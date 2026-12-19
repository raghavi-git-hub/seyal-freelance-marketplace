import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#070B1A",
          950: "#050814",
          900: "#070B1A",
          800: "#0F1629",
          700: "#16203B",
          600: "#1E2A4A",
        },
        brand: {
          violet: "#7C3AED",
          "violet-bright": "#8B5CF6",
          blue: "#3B82F6",
          cyan: "#22D3EE",
          emerald: "#10B981",
          amber: "#F59E0B",
          rose: "#F43F5E",
        },
        surface: "var(--fm-surface)",
        "surface-elevated": "var(--fm-surface-elevated)",
        canvas: "var(--fm-bg)",
        ink: "var(--fm-ink)",
        muted: "var(--fm-muted)",
        line: "var(--fm-border)",
      },
      fontFamily: {
        display: ["var(--font-plus-jakarta)", "Plus Jakarta Sans", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(2, 6, 23, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
        "glow-violet": "0 0 28px rgba(124, 58, 237, 0.42)",
        "glow-blue": "0 0 28px rgba(59, 130, 246, 0.38)",
        "glow-cyan": "0 0 24px rgba(34, 211, 238, 0.32)",
        card: "0 16px 40px -12px rgba(2, 6, 23, 0.45)",
      },
      backgroundImage: {
        "gradient-brand": "linear-gradient(135deg, #7C3AED 0%, #3B82F6 55%, #22D3EE 100%)",
        "gradient-cta": "linear-gradient(135deg, #4C1D95 0%, #2563EB 60%, #0891B2 100%)",
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
