import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#060b1c",
          900: "#0b1430",
          800: "#141f44",
          700: "#1e2c5e",
        },
        grid: {
          DEFAULT: "#2a3a6b",
        },
        power: {
          blue: "#3b82f6",
          cyan: "#22d3ee",
          solar: "#facc15",
          ess: "#22c55e",
          dr: "#f472b6",
          danger: "#ef4444",
        },
      },
      fontFamily: {
        sans: [
          "ui-sans-serif",
          "system-ui",
          "Pretendard",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Apple SD Gothic Neo",
          "Noto Sans KR",
          "sans-serif",
        ],
      },
      container: {
        center: true,
        padding: "1.25rem",
        screens: {
          sm: "100%",
          md: "100%",
          lg: "1024px",
          xl: "1200px",
        },
      },
    },
  },
  plugins: [],
};

export default config;
