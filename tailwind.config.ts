import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Design-token colors — source of truth is the CSS vars in globals.css
        ink: "var(--ink)",
        paper: "var(--paper)",
        signal: "var(--signal)",
        muted: "var(--muted)",
        // Subtle surface shades derived from the tokens
        "ink-soft": "var(--ink-soft)",
        "paper-dark": "var(--paper-dark)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        mono: ["var(--font-jetbrains-mono)", "Menlo", "monospace"],
      },
      animation: {
        "fade-rise": "fade-rise 0.8s cubic-bezier(0.22, 1, 0.36, 1) both",
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
        "blink-cursor": "blink-cursor 1s step-end infinite",
        "typewriter": "typewriter var(--tw-duration, 2.5s) steps(var(--tw-steps, 40)) forwards",
      },
      keyframes: {
        "fade-rise": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.4", transform: "scale(0.85)" },
        },
        "blink-cursor": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        "typewriter": {
          from: { width: "0" },
          to: { width: "100%" },
        },
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      boxShadow: {
        "lift": "0 4px 24px 0 rgba(15, 20, 23, 0.12)",
        "lift-lg": "0 8px 40px 0 rgba(15, 20, 23, 0.16)",
      },
    },
  },
  plugins: [],
};

export default config;
