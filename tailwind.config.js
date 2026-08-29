/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Site-wide theme tokens. Values are CSS variables (defined for
        // :root/light and .dark in index.css) so every existing class like
        // bg-surface-2, text-text, border-border, bg-accent/30 etc. across
        // the whole app repaints automatically when the `dark` class is
        // toggled on <html> — no need to touch each component.
        bg: {
          DEFAULT: "rgb(var(--color-bg) / <alpha-value>)",
          raised: "rgb(var(--color-bg-raised) / <alpha-value>)",
        },
        surface: {
          DEFAULT: "rgb(var(--color-surface) / <alpha-value>)",
          2: "rgb(var(--color-surface-2) / <alpha-value>)",
          3: "rgb(var(--color-surface-3) / <alpha-value>)",
        },
        border: {
          DEFAULT: "rgb(var(--color-border) / <alpha-value>)",
          subtle: "rgb(var(--color-border-subtle) / <alpha-value>)",
        },
        text: {
          DEFAULT: "rgb(var(--color-text) / <alpha-value>)",
          muted: "rgb(var(--color-text-muted) / <alpha-value>)",
          faint: "rgb(var(--color-text-faint) / <alpha-value>)",
        },
        // Orange replaced with a deep, professional navy — reads as
        // trustworthy/enterprise rather than a generic "brand color".
        accent: {
          DEFAULT: "rgb(var(--color-accent) / <alpha-value>)",
          hover: "rgb(var(--color-accent-hover) / <alpha-value>)",
          dim: "rgb(var(--color-accent-dim) / <alpha-value>)",
          50: "rgb(var(--color-accent-50) / <alpha-value>)",
        },
        success: "rgb(var(--color-success) / <alpha-value>)",
        warning: "rgb(var(--color-warning) / <alpha-value>)",
        error: "rgb(var(--color-error) / <alpha-value>)",
        info: "rgb(var(--color-info) / <alpha-value>)",

        // Frozen snapshot of the OLD dark theme, used by the footer AND the
        // permanently-dark navbar so they keep their exact look regardless
        // of the site-wide light/dark toggle. Do not use these tokens
        // anywhere content-area related — use the tokens above instead.
        // NOTE: footerAccent/footerAccentHover were orange — replaced with a
        // navy-blue (matching the site's new accent family) at explicit
        // request, while footerBg/footerText/etc. remain untouched.
        footerBg: "#111111",
        footerSurface2: "#1B1E23",
        footerSurface3: "#22262C",
        footerBorder: "#2A2E35",
        footerBorderSubtle: "#1E2126",
        footerText: "#F2F3F5",
        footerTextMuted: "#A7ACB8",
        footerTextFaint: "#7C828F",
        footerAccent: "#5B9BD5",
        footerAccentHover: "#7DB2E0",
        footerBtnText: "#0A0B0D",
      },
      fontFamily: {
        // Mileast for the Hero headline only, Manrope for absolutely
        // everything else on the site. The old separate monospace face
        // for prices/labels has been dropped in favor of Manrope so
        // prices read as plain numbers, not "styled" — this key is kept
        // as `mono` only so the ~140 existing `font-mono` usages across
        // the app don't need touching.
        display: ["Mileast", "Manrope", "sans-serif"],
        body: ["Manrope", "sans-serif"],
        mono: ["Manrope", "sans-serif"],
        quirkoo: ["Quirkoo", "cursive"],
        gorvex: ["Gorvex", "cursive"],
        alphagen: ["Alphagen", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(16,20,26,0.05), 0 8px 24px -8px rgba(16,20,26,0.10)",
        raised: "0 4px 16px -4px rgba(16,20,26,0.14)",
        glow: "0 0 0 1px rgba(30,58,95,0.35), 0 0 24px -4px rgba(30,58,95,0.25)",
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(180deg, rgba(30,58,95,0.05) 0%, rgba(255,255,255,0) 60%)",
      },
      keyframes: {
        "pulse-signal": {
          "0%": { strokeDashoffset: "240" },
          "100%": { strokeDashoffset: "0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        signal: "pulse-signal 2.4s linear infinite",
        "fade-up": "fade-up 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};