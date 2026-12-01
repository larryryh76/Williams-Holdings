import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#f2f5ef",
          100: "#e2ebdd",
          200: "#c5d8bd",
          300: "#a4c09a",
          400: "#7ea474",
          500: "#5d8554",
          600: "#456b3f",
          700: "#365534",
          800: "#2b442b",
          900: "#243826",
          950: "#111f16",
        },
        sage: {
          50: "#f7f8f2",
          100: "#eef0e6",
          200: "#dee3d3",
          300: "#c8d1b8",
          400: "#adba99",
          500: "#95a47f",
          600: "#7b8a66",
          700: "#606d50",
          800: "#4e5943",
          900: "#424b3a",
          950: "#22281d",
        },
        ink: {
          DEFAULT: "#1c2521",
          soft: "#3b4641",
          muted: "#68736c",
        },
        navy: {
          800: "#172029",
          900: "#111a22",
          950: "#0b1319",
        },
        cream: {
          50: "#fbfaf5",
          100: "#f5f3ea",
          200: "#ebe8dc",
          300: "#ddd9c9",
          400: "#c9c4b1",
        },
        moss: "#8fa886",
        mist: "#dfe7da",
      },
      fontFamily: {
        sans: ["Manrope Variable", "Manrope", "system-ui", "sans-serif"],
        serif: ["Instrument Serif", "Georgia", "serif"],
      },
      fontSize: {
        "display-sm": ["clamp(2.5rem, 5vw, 4.5rem)", { lineHeight: "0.98", letterSpacing: "-0.035em" }],
        "display-md": ["clamp(3rem, 7vw, 6.5rem)", { lineHeight: "0.95", letterSpacing: "-0.04em" }],
        "display-lg": ["clamp(3.5rem, 9vw, 8.5rem)", { lineHeight: "0.9", letterSpacing: "-0.045em" }],
      },
      boxShadow: {
        soft: "0 24px 80px -32px rgba(17, 31, 22, 0.28)",
        card: "0 18px 55px -30px rgba(8, 22, 14, 0.55)",
        inset: "inset 0 1px 0 rgba(255,255,255,0.12)",
      },
      backgroundImage: {
        "grain": "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")",
      },
      animation: {
        "fade-in": "fade-in 0.8s ease-out both",
        "slow-spin": "spin 80s linear infinite",
        "float-slow": "float-slow 7s ease-in-out infinite",
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
