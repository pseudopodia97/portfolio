import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Night: the arcade-dark ground. Paper: screen-print white for text.
        night: { DEFAULT: "#0B0D12", raised: "#161A24", line: "#566078" },
        paper: { DEFAULT: "#F2EFE6", dim: "#A9AFBC" },
        // Chomp: the chomper's yellow. It owns the iluminr field, the trail and the primary action.
        chomp: { DEFAULT: "#FFC531", shade: "#B98A12", ink: "#4A3800" },
        // Spot inks: one per career stop.
        spot: { cyan: "#3FC1C9", pink: "#FF6FA8", green: "#4CC38A" },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: { measure: "66ch" },
    },
  },
  plugins: [],
};
export default config;
