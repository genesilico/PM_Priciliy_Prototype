import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          base: "#FAFAFB",
          alt: "#F7F7F8",
          surface: "#FFFFFF",
        },
        ink: {
          DEFAULT: "#111827",
          muted: "#6B7280",
          faint: "#9CA3AF",
        },
        line: "#E5E7EB",
        brand: {
          DEFAULT: "#0F172A",
          teal: "#14B8A6",
        },
        status: {
          success: "#10B981",
          successBg: "#D1FAE5",
          warning: "#F59E0B",
          warningBg: "#FEF3C7",
          danger: "#EF4444",
          dangerBg: "#FEE2E2",
          info: "#3B82F6",
          infoBg: "#DBEAFE",
        },
        tint: {
          mutation: "#EDE9FE",
          pathway: "#FEE2E2",
          mechanism: "#FEF3C7",
          therapy: "#CCFBF1",
          guideline: "#DBEAFE",
        },
      },
      fontFamily: {
        sans: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Inter",
          "sans-serif",
        ],
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "JetBrains Mono",
          "Menlo",
          "monospace",
        ],
      },
      letterSpacing: {
        caption: "0.08em",
      },
      fontSize: {
        caption: ["11px", { lineHeight: "16px", letterSpacing: "0.08em" }],
      },
    },
  },
  plugins: [],
};

export default config;
