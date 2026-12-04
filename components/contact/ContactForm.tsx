"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  FileUp,
  X,
} from "lucide-react";
import { services } from "@/lib/services";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

type ContactFormProps = {
  fallbackEmail: string;
  initialService?: string;
};

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  website: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

type Web3FormsResponse = {
  success?: boolean;
  message?: string;
  error?: string;
  body?: {
    message?: string;
  };
};

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ?? "";
const WEB3FORMS_SUBJECT = "New Williams Holdings Website Inquiry";
const deliveryConfigured = Boolean(WEB3FORMS_ACCESS_KEY);

const emptyForm: FormState = {
  fullName: "",
  email: "",
  phone: "",
  service: "",
  message: "",
  website: "",
};

const ALLOWED_INTENTS = new Set([
  "technology-project",
  "training",
  "mentoring",
  "hiring",
  "cv",
  "ai-project",
  "social-media",
  "consulting",
  "customer-service",
  "hire",
  "project",
  "service",
]);

const FIELD_IDS: Record<Exclude<keyof FormState, "website">, string> = {
  fullName: "full-name",
  email: "email",
  phone: "phone",
  service: "service",
  message: "message",
};

export function ContactForm({
  fallbackEmail,
  initialService = "",
}: ContactFormProps) {
  const searchParams = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null);
  const submittingRef = useRef(false);
  const [form, setForm] = useState<FormState>(() => ({
    ...emptyForm,
    service: services.some((service) => service.slug === initialService)
      ? initialService
      : "",
  }));
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<{
    message: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [cvFileError, setCvFileError] = useState<string | null>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  const serviceParam = searchParams.get("service") ?? "";
  const intentParam = searchParams.get("intent") ?? "";
  const intent = ALLOWED_INTENTS.has(intentParam) ? intentParam : "general";
  const isCv = intent === "cv";
  const isHire = intent === "hire" || intent === "hiring";
  const serviceFromQuery = services.find((service) => service.slug === serviceParam);

  useEffect(() => {
    if (!submitted) return;
    window.requestAnimationFrame(() => successHeadingRef.current?.focus());
  }, [submitted]);

  useEffect(() => {
    if (!intentParam) return;
    window.requestAnimationFrame(() => {
      document.getElementById("enquiry-form")?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start",
      });
    });
  }, [intentParam, serviceParam]);

  const context = useMemo(() => {
    if (isCv) {
      return {
        eyebrow: "Recruitment pathway · Job seekers",
        title: "Submit your CV",
        description:
          "Tell us about yourself and attach your CV. You can also include a link to your portfolio or professional profile.",
        messageLabel: "About you",
        messagePlaceholder:
          "Share a short introduction, your area of experience and any relevant portfolio or professional profile link.",
        messageHint: "Attach your CV above. A portfolio or professional profile link is optional.",
      };
    }
    if (isHire) {
      return {
        eyebrow: "Recruitment pathway · Employers",
        title: "Hire talent",
        description:
          "Tell us about the role you need to fill and the kind of person who would succeed in it.",
        messageLabel: "About the role",
        messagePlaceholder:
          "Tell us about the role, the skills you need and your preferred timeline.",
        messageHint: "",
      };
    }
    if (serviceFromQuery) {
      return {
        eyebrow: `Enquiry · ${serviceFromQuery.title}`,
        title: "Tell us what you need",
        description:
          "Share a little context about your enquiry and we will take it from there.",
        messageLabel: "Message",
        messagePlaceholder: "How can Williams Holdings help?",
        messageHint: "",
      };
    }
    return {
      eyebrow: "Enquiry form",
      title: "Tell us what you need",
      description:
        "Whether you want to learn a skill, hire talent, build a solution or grow your business, start the conversation here.",
      messageLabel: "Message",
      messagePlaceholder: "How can Williams Holdings help?",
      messageHint: "",
    };
  }, [isCv, isHire, serviceFromQuery]);

  const updateField = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    if (field !== "website" && errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
    if (serverError) setServerError(null);
  };

  const validate = () => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.phone.trim()) {
      const digits = form.phone.replace(/\D/g, "");
      if (digits.length < 7 || digits.length > 16) {
        nextErrors.phone = "Please enter a valid phone number, or leave this blank.";
      }
    }
    if (!form.service) {
      nextErrors.service = "Please choose a service of interest.";
    }
    if (!form.message.trim()) {
      nextErrors.message = "Please tell us how we can help.";
    } else if (form.message.trim().length < 10) {
      nextErrors.message = "Please add a little more detail (at least 10 characters).";
    }
    const cvInvalid = isCv && (!cvFile || cvFile.size > 3 * 1024 * 1024 || !/\.(pdf|doc|docx)$/i.test(cvFile.name));
    if (isCv) {
      setCvFileError(!cvFile ? "Please attach your CV." : cvFile.size > 3 * 1024 * 1024 ? "Your CV must be 3 MB or smaller." : !/\.(pdf|doc|docx)$/i.test(cvFile.name) ? "Please upload a PDF, DOC or DOCX file." : null);
    }
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0 || cvInvalid) {
      window.requestAnimationFrame(() => {
        const firstInvalid = formRef.current?.querySelector<HTMLElement>(
          '[aria-invalid="true"]',
        );
        firstInvalid?.focus();
      });
      return false;
    }
    return true;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting || submittingRef.current) return;
    setServerError(null);
    setCopied(false);

    if (!validate()) return;

    if (form.website.trim()) {
      setServerError({
        message:
          "The enquiry could not be submitted. Please refresh the page and try again.",
      });
      return;
    }

    if (!deliveryConfigured && !isCv) {
      setServerError({
        message:
          "We could not send your message right now. Please try again or email us directly.",
      });
      return;
    }

    const selectedService = services.find(
      (service) => service.slug === form.service,
    );

    submittingRef.current = true;
    setIsSubmitting(true);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);

    try {
      if (isCv) {
        if (!cvFile) {
          setServerError({ message: "Please attach your CV before submitting." });
          return;
        }
        const cvPayload = new FormData();
        cvPayload.set("fullName", form.fullName.trim());
        cvPayload.set("email", form.email.trim());
        cvPayload.set("phone", form.phone.trim());
        cvPayload.set("service", selectedService?.title ?? form.service);
        cvPayload.set("message", form.message.trim());
        cvPayload.set("website", form.website.trim());
        cvPayload.set("cv", cvFile);
        const cvResponse = await fetch("/api/cv-submissions", {
          method: "POST",
          body: cvPayload,
          signal: controller.signal,
        });
        const cvData = (await cvResponse.json().catch(() => null)) as { success?: boolean; error?: string } | null;
        if (!cvResponse.ok || cvData?.success !== true) {
          setServerError({ message: cvData?.error ?? "We could not send your CV right now. Please try again or email us directly." });
          return;
        }
        setSubmitted(true);
        setCvFile(null);
        setCvFileError(null);
        setForm((current) => ({ ...emptyForm, service: current.service }));
        return;
      }

      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: WEB3FORMS_SUBJECT,
          from_name: "Williams Holdings Website",
          name: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim() || "Not provided",
          "Service of Interest": selectedService?.title ?? form.service,
          "Enquiry Type": intent,
          message: form.message.trim(),
          replyto: form.email.trim(),
          botcheck: form.website.trim(),
        }),
        signal: controller.signal,
      });

      let data: Web3FormsResponse | null = null;
      try {
        data = (await response.json()) as Web3FormsResponse;
      } catch {
        data = null;
      }

      if (!response.ok || data?.success !== true) {
        setServerError({
          message:
            "We could not send your message right now. Please try again, or email us directly using the contact details below.",
        });
        return;
      }

      setSubmitted(true);
      setForm((current) => ({
        ...emptyForm,
        service: current.service,
      }));
    } catch (error) {
      setServerError({
        message:
          error instanceof DOMException && error.name === "AbortError"
            ? "The request took too long to complete, so your message may not have been sent. Please try again or use the direct contact details."
            : "A network error stopped the message from being sent. Please check your connection and try again.",
      });
    } finally {
      window.clearTimeout(timeout);
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const messageDraft = `Enquiry for Williams Holdings\n\nName: ${form.fullName}\nEmail: ${form.email}\nPhone: ${form.phone}\nService: ${
    services.find((service) => service.slug === form.service)?.title ?? ""
  }\n\n${form.message}`;

  const mailtoHref = fallbackEmail
    ? `mailto:${fallbackEmail}?subject=${encodeURIComponent(
        "Website enquiry — Williams Holdings",
      )}&body=${encodeURIComponent(messageDraft)}`
    : "";

  const copyDraft = async () => {
    try {
      await navigator.clipboard.writeText(messageDraft);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  if (submitted) {
    return (
      <div
        id="enquiry-form"
        className="flex min-h-[560px] scroll-mt-28 flex-col justify-between border border-forest-950/12 bg-cream-50 p-7 sm:p-10"
      >
        <div>
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-forest-800 text-cream-50">
            <CheckCircle2 className="h-6 w-6" strokeWidth={1.5} />
          </span>
          <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.2em] text-forest-700">
            Message sent
          </p>
          <h2
            ref={successHeadingRef}
            tabIndex={-1}
            className="mt-4 max-w-[14ch] text-[clamp(2.2rem,4vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.04em] outline-none"
          >
            Thank you for reaching out.
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-[1.8] text-ink-soft">
            Your message has been sent to Williams Holdings. We will use the
            details you provided to follow up.
          </p>
        </div>
        <div className="mt-10 border-t border-forest-950/12 pt-6">
          <Button
            variant="outline"
            onClick={() => {
              setSubmitted(false);
              setErrors({});
              setServerError(null);
            }}
            withArrow={false}
          >
            Send another message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      id="enquiry-form"
      className="scroll-mt-28 border border-forest-950/12 bg-cream-50 p-6 sm:p-8 lg:p-10"
    >
      <div className="border-b border-forest-950/12 pb-7">
        <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-forest-700">
          {context.eyebrow}
        </p>
        <h2 className="mt-3 text-[clamp(2rem,3.5vw,2.9rem)] font-medium leading-[1.02] tracking-[-0.035em]">
          {context.title}
        </h2>
        <p className="mt-3 max-w-xl text-[14px] leading-[1.75] text-ink-soft">
          {context.description}
        </p>
      </div>

      <form
        ref={formRef}
        className="mt-7"
        onSubmit={handleSubmit}
        noValidate
        aria-busy={isSubmitting}
        aria-describedby={serverError ? "form-server-error" : undefined}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="field-label" htmlFor={FIELD_IDS.fullName}>
              Full Name <span aria-hidden="true">*</span>
              <span className="sr-only">(required)</span>
            </label>
            <input
              id={FIELD_IDS.fullName}
              name="fullName"
              type="text"
              autoComplete="name"
              required
              maxLength={100}
              className="field-input"
              value={form.fullName}
              onChange={(event) => updateField("fullName", event.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "full-name-error" : undefined}
            />
            {errors.fullName ? (
              <p id="full-name-error" className="field-error">
                {errors.fullName}
              </p>
            ) : null}
          </div>

          <div>
            <label className="field-label" htmlFor={FIELD_IDS.email}>
              Email Address <span aria-hidden="true">*</span>
              <span className="sr-only">(required)</span>
            </label>
            <input
              id={FIELD_IDS.email}
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              required
              maxLength={200}
              className="field-input"
              value={form.email}
              onChange={(event) => updateField("email", event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email ? (
              <p id="email-error" className="field-error">
                {errors.email}
              </p>
            ) : null}
          </div>

          <div>
            <label className="field-label" htmlFor={FIELD_IDS.phone}>
              Phone Number{" "}
              <span className="normal-case tracking-normal text-ink-muted/60">
                (optional)
              </span>
            </label>
            <input
              id={FIELD_IDS.phone}
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              maxLength={40}
              className="field-input"
              value={form.phone}
              onChange={(event) => updateField("phone", event.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined}
            />
            {errors.phone ? (
              <p id="phone-error" className="field-error">
                {errors.phone}
              </p>
            ) : null}
          </div>

          <div>
            <label className="field-label" htmlFor={FIELD_IDS.service}>
              Service of Interest <span aria-hidden="true">*</span>
              <span className="sr-only">(required)</span>
            </label>
            <div className="relative">
              <select
                id={FIELD_IDS.service}
                name="service"
                required
                className={cn("field-input appearance-none pr-10")}
                value={form.service}
                onChange={(event) => updateField("service", event.target.value)}
                aria-invalid={Boolean(errors.service)}
                aria-describedby={errors.service ? "service-error" : undefined}
              >
                <option value="">Select a service</option>
                {services.map((service) => (
                  <option key={service.slug} value={service.slug}>
                    {service.title}
                  </option>
                ))}
              </select>
              <span
                className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-forest-700"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 12 8"
                  className="h-2 w-3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                >
                  <path d="m1 1.5 5 5 5-5" />
                </svg>
              </span>
            </div>
            {errors.service ? (
              <p id="service-error" className="field-error">
                {errors.service}
              </p>
            ) : null}
          </div>
        </div>

        {isCv ? (
          <div className="mt-5">
            <label className="field-label" htmlFor="cv-upload">
              Upload your CV <span aria-hidden="true">*</span>
              <span className="sr-only">(required)</span>
            </label>
            <div className="mt-2 border border-dashed border-forest-950/25 bg-cream-100/50 p-4 sm:p-5">
              <label htmlFor="cv-upload" className="flex cursor-pointer flex-col items-center justify-center gap-2 py-3 text-center">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-forest-950/15 text-forest-700"><FileUp className="h-4 w-4" strokeWidth={1.6} /></span>
                <span className="text-[12px] font-medium text-forest-950">Choose a CV from your device</span>
                <span className="text-[11px] text-ink-muted/70">PDF, DOC or DOCX · Maximum 3 MB</span>
              </label>
              <input id="cv-upload" name="cv" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" className="sr-only" onChange={(event) => {
                const selected = event.target.files?.[0] ?? null;
                setCvFile(selected);
                setCvFileError(!selected ? null : selected.size > 3 * 1024 * 1024 ? "Your CV must be 3 MB or smaller." : !/\.(pdf|doc|docx)$/i.test(selected.name) ? "Please upload a PDF, DOC or DOCX file." : null);
              }} aria-invalid={Boolean(cvFileError)} aria-describedby="cv-upload-hint" />
              {cvFile ? (
                <div className="mt-3 flex items-center justify-between gap-3 border-t border-forest-950/10 pt-3">
                  <span className="flex min-w-0 items-center gap-2 text-[12px] text-forest-950"><FileUp className="h-4 w-4 shrink-0 text-forest-700" /><span className="truncate">{cvFile.name}</span><span className="shrink-0 text-ink-muted/70">({(cvFile.size / (1024 * 1024)).toFixed(2)} MB)</span></span>
                  <button type="button" onClick={() => { setCvFile(null); setCvFileError(null); const input = document.getElementById("cv-upload") as HTMLInputElement | null; if (input) input.value = ""; }} className="inline-flex shrink-0 items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-ink-muted hover:text-forest-950" aria-label="Remove selected CV"><X className="h-3.5 w-3.5" /> Remove</button>
                </div>
              ) : null}
            </div>
            <p id="cv-upload-hint" className="mt-2 text-[11px] leading-relaxed text-ink-muted/70">Your CV will be sent privately to the Williams Holdings recruitment inbox.</p>
            {cvFileError ? <p className="field-error" role="alert">{cvFileError}</p> : null}
          </div>
        ) : null}

        <div className="mt-5">
          <label className="field-label" htmlFor={FIELD_IDS.message}>
            {context.messageLabel} <span aria-hidden="true">*</span>
            <span className="sr-only">(required)</span>
          </label>
          <textarea
            id={FIELD_IDS.message}
            name="message"
            rows={6}
            required
            maxLength={5000}
            className="field-input resize-y"
            placeholder={context.messagePlaceholder}
            value={form.message}
            onChange={(event) => updateField("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? "message-error" : "message-hint"
            }
          />
          <div id="message-hint" className="mt-2 text-[11px] leading-relaxed text-ink-muted/70">
            {context.messageHint ||
              "Please share enough context for us to understand what you need."}
          </div>
          {errors.message ? (
            <p id="message-error" className="field-error">
              {errors.message}
            </p>
          ) : null}
        </div>

        <div className="sr-only" aria-hidden="true">
          <label htmlFor="website-field">Leave this field empty</label>
          <input
            id="website-field"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(event) => updateField("website", event.target.value)}
          />
        </div>

        <input type="hidden" name="intent" value={intent} />

        <div
          id="form-server-error"
          aria-live="polite"
          className={cn("mt-5", !serverError && "sr-only")}
        >
          {serverError ? (
            <div className="border border-[#8a3d2f]/30 bg-[#f6eae4] p-4 text-[13px] leading-relaxed text-[#6f3025]">
              <p className="flex items-start gap-2 font-medium">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                <span>{serverError.message}</span>
              </p>
              <p className="mt-2 pl-6 text-[12px]">
                No message was sent. Please try again, or use the email draft
                below to send your details directly.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3 pl-6">
                <button
                  type="button"
                  onClick={copyDraft}
                  className="inline-flex items-center gap-2 border border-[#6f3025]/25 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#6f3025] transition-colors hover:bg-[#6f3025] hover:text-cream-50"
                >
                  {copied ? <Check className="h-3.5 w-3.5" strokeWidth={1.8} /> : <Copy className="h-3.5 w-3.5" strokeWidth={1.6} />}
                  {copied ? "Copied" : "Copy message details"}
                </button>
                {mailtoHref ? (
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.13em] underline underline-offset-4"
                  >
                    <Mail className="h-3.5 w-3.5" strokeWidth={1.6} />
                    Open email draft
                  </a>
                ) : null}
              </div>
              <span className="sr-only" aria-live="polite">
                {copied ? "Your message details were copied to the clipboard." : ""}
              </span>
            </div>
          ) : null}
        </div>

        <div className="mt-7 flex flex-col gap-4 border-t border-forest-950/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xs text-[11px] leading-relaxed text-ink-muted/70">
            Fields marked with an asterisk are required. We only use your details
            to respond to this enquiry.
          </p>
          <Button
            type="submit"
            disabled={isSubmitting}
            loading={isSubmitting}
            withArrow={!isSubmitting}
            className="shrink-0"
          >
            {isSubmitting ? (
              <span className="inline-flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.7} />
                Sending…
              </span>
            ) : (
              "Send Message"
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
