import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const MAX_FILE_BYTES = 3 * 1024 * 1024;
const ALLOWED_EXTENSIONS = new Set([".pdf", ".doc", ".docx"]);
const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);
const DESTINATION_EMAIL = "info.williamsholdings01@gmail.com";
const rateLimit = new Map<string, { count: number; resetAt: number }>();

function jsonError(message: string, status: number) {
  return NextResponse.json({ success: false, error: message }, { status });
}

function base64Lines(value: Buffer) {
  return value.toString("base64").replace(/.{1,76}/g, "$&\r\n").trim();
}

function safeHeader(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function isAllowedOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === request.nextUrl.host;
  } catch {
    return false;
  }
}

function isValidFileSignature(extension: string, bytes: Buffer) {
  if (extension === ".pdf") return bytes.subarray(0, 5).toString("ascii") === "%PDF-";
  if (extension === ".doc") {
    return bytes.subarray(0, 8).equals(Buffer.from([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]));
  }
  if (extension === ".docx") return bytes.subarray(0, 2).toString("ascii") === "PK";
  return false;
}

async function getGmailAccessToken() {
  const clientId = process.env.GMAIL_OAUTH_CLIENT_ID;
  const clientSecret = process.env.GMAIL_OAUTH_CLIENT_SECRET;
  const refreshToken = process.env.GMAIL_OAUTH_REFRESH_TOKEN;

  if (!clientId || !clientSecret || !refreshToken) {
    throw new Error("CV email delivery is not configured yet.");
  }

  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      refresh_token: refreshToken,
      grant_type: "refresh_token",
    }),
    cache: "no-store",
  });
  const data = (await response.json().catch(() => null)) as
    | { access_token?: string; error?: string }
    | null;

  if (!response.ok || !data?.access_token) {
    throw new Error("Google could not authorize CV email delivery.");
  }
  return data.access_token;
}

export async function POST(request: NextRequest) {
  if (!isAllowedOrigin(request)) return jsonError("Request origin could not be verified.", 403);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now();
  const current = rateLimit.get(ip);
  if (current && current.resetAt > now && current.count >= 5) {
    return jsonError("Too many application attempts. Please try again later.", 429);
  }
  if (!current || current.resetAt <= now) {
    rateLimit.set(ip, { count: 1, resetAt: now + 60 * 60 * 1000 });
  } else {
    current.count += 1;
  }

  try {
    const form = await request.formData();
    if (String(form.get("website") ?? "").trim()) {
      return NextResponse.json({ success: true });
    }

    const fullName = safeHeader(String(form.get("fullName") ?? ""));
    const email = safeHeader(String(form.get("email") ?? ""));
    const phone = safeHeader(String(form.get("phone") ?? ""));
    const service = safeHeader(String(form.get("service") ?? ""));
    const message = String(form.get("message") ?? "").trim();
    const file = form.get("cv");

    if (!fullName || fullName.length > 100) return jsonError("Please provide a valid full name.", 400);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 200) {
      return jsonError("Please provide a valid email address.", 400);
    }
    if (!service || service.length > 120) return jsonError("Please select Recruitment & Staffing.", 400);
    if (message.length < 10 || message.length > 5000) return jsonError("Please provide a little more information about yourself.", 400);
    if (!(file instanceof File) || file.size === 0) return jsonError("Please attach your CV.", 400);
    if (file.size > MAX_FILE_BYTES) return jsonError("Your CV must be 3 MB or smaller.", 413);

    const filename = file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-120);
    const extension = filename.slice(filename.lastIndexOf(".")).toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(extension) || !ALLOWED_MIME_TYPES.has(file.type)) {
      return jsonError("Only PDF, DOC and DOCX CV files are accepted.", 415);
    }

    const attachment = Buffer.from(await file.arrayBuffer());
    if (!isValidFileSignature(extension, attachment)) {
      return jsonError("The uploaded file does not appear to be a valid CV document.", 415);
    }

    const sender = process.env.GMAIL_SENDER_EMAIL;
    if (!sender || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sender)) {
      return jsonError("CV email delivery is not configured yet.", 503);
    }

    const accessToken = await getGmailAccessToken();
    const boundary = "cv-" + crypto.randomUUID();
    const subject = "CV Application — " + fullName;
    const textBody = [
      "A new CV application was submitted through williamsholdings.tech.",
      "",
      "Name: " + fullName,
      "Email: " + email,
      "Phone: " + (phone || "Not provided"),
      "Service: " + service,
      "",
      "Applicant introduction:",
      message,
    ].join("\r\n");
    const mimeMessage = [
      "From: Williams Holdings Recruitment <" + sender + ">",
      "To: " + DESTINATION_EMAIL,
      "Reply-To: " + email,
      "Subject: =?UTF-8?B?" + Buffer.from(subject).toString("base64") + "?=",
      "MIME-Version: 1.0",
      'Content-Type: multipart/mixed; boundary="' + boundary + '"',
      "",
      "--" + boundary,
      'Content-Type: text/plain; charset="UTF-8"',
      "Content-Transfer-Encoding: base64",
      "",
      base64Lines(Buffer.from(textBody, "utf8")),
      "--" + boundary,
      "Content-Type: " + file.type + '; name="' + filename + '"',
      "Content-Transfer-Encoding: base64",
      'Content-Disposition: attachment; filename="' + filename + '"',
      "",
      base64Lines(attachment),
      "--" + boundary + "--",
      "",
    ].join("\r\n");

    const raw = Buffer.from(mimeMessage, "utf8").toString("base64url");
    const sendResponse = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages/send", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + accessToken,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ raw }),
      cache: "no-store",
    });

    if (!sendResponse.ok) {
      return jsonError("We could not deliver your CV email. Please try again or use the direct email address.", 502);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error instanceof Error && error.message.includes("not configured")) {
      return jsonError("CV email delivery is not configured yet. Please use the direct email address for now.", 503);
    }
    return jsonError("We could not process your CV application. Please try again or email us directly.", 500);
  }
}
