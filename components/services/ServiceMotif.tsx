import type { ServiceMotif as MotifName } from "@/lib/services";
import { cn } from "@/lib/utils";

type ServiceMotifProps = {
  motif: MotifName;
  className?: string;
};

/**
 * Bespoke line artwork that gives each service a recognisable visual signature
 * while staying inside the shared brand language.
 */
export function ServiceMotif({ motif, className }: ServiceMotifProps) {
  const shared = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1,
    vectorEffect: "non-scaling-stroke" as const,
  };

  return (
    <svg
      viewBox="0 0 320 320"
      className={cn("h-full w-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      {motif === "circuit" ? (
        <g {...shared}>
          <circle cx="160" cy="160" r="118" opacity=".22" />
          <circle cx="160" cy="160" r="84" opacity=".32" strokeDasharray="2 7" />
          <path d="M64 110h72v40h54V88h66" opacity=".65" />
          <path d="M74 212h54v-38h44v72h70" opacity=".5" />
          <path d="M112 54v64M218 230v-56M42 160h48M230 160h48" opacity=".28" />
          <rect x="136" y="136" width="48" height="48" rx="2" opacity=".8" />
          <circle cx="64" cy="110" r="4" fill="currentColor" stroke="none" />
          <circle cx="256" cy="88" r="4" fill="currentColor" stroke="none" />
          <circle cx="242" cy="174" r="3" fill="currentColor" stroke="none" opacity=".7" />
        </g>
      ) : null}

      {motif === "learning" ? (
        <g {...shared}>
          <path d="M58 236h204" opacity=".35" />
          <path d="M86 236V122l74-44 74 44v114" opacity=".55" />
          <path d="M110 236v-98l50-30 50 30v98" opacity=".8" />
          <path d="M142 236v-74h36v74M160 114v48" opacity=".55" />
          <path d="M54 98h34M232 98h34M64 146h24M232 146h24" opacity=".3" />
          <circle cx="232" cy="68" r="5" fill="currentColor" stroke="none" opacity=".7" />
          <path d="M210 68h-28" opacity=".4" />
        </g>
      ) : null}

      {motif === "compass" ? (
        <g {...shared}>
          <circle cx="160" cy="160" r="118" opacity=".3" />
          <circle cx="160" cy="160" r="88" opacity=".5" />
          <circle cx="160" cy="160" r="58" opacity=".25" strokeDasharray="2 6" />
          <path d="M160 42v34M160 244v34M42 160h34M244 160h34" opacity=".45" />
          <path d="M206 110l-26 66-60 34 28-66 58-34Z" opacity=".9" />
          <circle cx="160" cy="160" r="4" fill="currentColor" stroke="none" />
          <path d="M90 84l18 18M230 84l-18 18M90 236l18-18M230 236l-18-18" opacity=".35" />
        </g>
      ) : null}

      {motif === "talent" ? (
        <g {...shared}>
          <circle cx="160" cy="118" r="24" opacity=".8" />
          <path d="M118 206c0-26 19-46 42-46s42 20 42 46" opacity=".8" />
          <circle cx="78" cy="78" r="15" opacity=".4" />
          <circle cx="246" cy="82" r="17" opacity=".4" />
          <circle cx="250" cy="236" r="13" opacity=".35" />
          <circle cx="68" cy="218" r="18" opacity=".35" />
          <path d="M93 90l44 17M234 95l-52 12M239 223l-54-26M86 205l46-24" opacity=".45" />
          <path d="M68 292h184" opacity=".2" />
        </g>
      ) : null}

      {motif === "intelligence" ? (
        <g {...shared}>
          <ellipse cx="160" cy="160" rx="126" ry="58" opacity=".28" transform="rotate(-24 160 160)" />
          <ellipse cx="160" cy="160" rx="126" ry="58" opacity=".28" transform="rotate(36 160 160)" />
          <circle cx="160" cy="160" r="48" opacity=".8" />
          <circle cx="160" cy="160" r="17" opacity=".7" />
          <path d="M160 112V74M160 246v-38M112 160H74M246 160h-38M126 126l-27-27M221 221l-27-27M194 126l27-27M99 221l27-27" opacity=".55" />
          <circle cx="160" cy="62" r="4" fill="currentColor" stroke="none" />
          <circle cx="257" cy="160" r="4" fill="currentColor" stroke="none" />
          <circle cx="221" cy="221" r="3" fill="currentColor" stroke="none" opacity=".7" />
        </g>
      ) : null}

      {motif === "presence" ? (
        <g {...shared}>
          <rect x="58" y="58" width="204" height="204" rx="2" opacity=".25" />
          <path d="M58 126h204M58 194h204M126 58v204M194 58v204" opacity=".18" />
          <path d="M102 208l34-54 34 30 49-74" opacity=".85" />
          <circle cx="136" cy="154" r="4" fill="currentColor" stroke="none" />
          <circle cx="170" cy="184" r="4" fill="currentColor" stroke="none" />
          <circle cx="219" cy="110" r="5" fill="currentColor" stroke="none" />
          <path d="M90 262h140M262 90v140" opacity=".3" />
        </g>
      ) : null}

      {motif === "growth" ? (
        <g {...shared}>
          <path d="M56 256h208M56 256V60" opacity=".3" />
          <path d="M84 218l44-48 38 26 66-98" opacity=".9" />
          <path d="M202 98h30v30" opacity=".9" />
          <path d="M90 260v-36M150 260v-62M210 260v-112M270 260v-166" opacity=".22" />
          <circle cx="128" cy="170" r="4" fill="currentColor" stroke="none" />
          <circle cx="166" cy="196" r="4" fill="currentColor" stroke="none" />
          <circle cx="84" cy="218" r="4" fill="currentColor" stroke="none" />
        </g>
      ) : null}

      {motif === "connection" ? (
        <g {...shared}>
          <circle cx="160" cy="160" r="46" opacity=".7" />
          <circle cx="160" cy="160" r="82" opacity=".45" />
          <circle cx="160" cy="160" r="118" opacity=".25" />
          <path d="M160 114a46 46 0 0 1 0 92" opacity=".65" />
          <path d="M104 112c-18 14-28 31-28 48s10 34 28 48M216 112c18 14 28 31 28 48s-10 34-28 48" opacity=".4" />
          <circle cx="160" cy="160" r="5" fill="currentColor" stroke="none" />
          <circle cx="244" cy="160" r="4" fill="currentColor" stroke="none" opacity=".7" />
          <circle cx="76" cy="160" r="4" fill="currentColor" stroke="none" opacity=".7" />
        </g>
      ) : null}
    </svg>
  );
}
