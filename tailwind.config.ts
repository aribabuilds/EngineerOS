import type { Config } from "tailwindcss";

/** Tokens live as CSS custom properties in globals.css (brief §2). */
const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        ink: "var(--text)",
        ink2: "var(--text-2)",
        sec: "var(--text-sec)",
        muted: "var(--muted)",
        tick: "var(--tick)",
      },
      fontFamily: {
        heading: ["var(--font-heading)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      maxWidth: {
        content: "1120px",
      },
    },
  },
  plugins: [],
};

export default config;
