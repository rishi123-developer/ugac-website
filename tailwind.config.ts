import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#05060B", 900: "#070914", 800: "#0B0E1C", 700: "#11152A", 600: "#1A1F3A" },
        gold: { DEFAULT: "#D5BD7C", 300: "#E6D4A3", 400: "#DCC88F", 500: "#D5BD7C", 600: "#B89E5B", 700: "#8F7843" },
        glow: { blue: "#4F7CFF", violet: "#8B6CFF" },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["'Instrument Serif'", "ui-serif", "Georgia", "serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      keyframes: {
        "slow-spin": { to: { transform: "rotate(360deg)" } },
        "slow-spin-rev": { to: { transform: "rotate(-360deg)" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } },
        shimmer: { "0%": { backgroundPosition: "0% 50%" }, "100%": { backgroundPosition: "200% 50%" } },
      },
      animation: {
        "slow-spin": "slow-spin 60s linear infinite",
        "slow-spin-rev": "slow-spin-rev 90s linear infinite",
        float: "float 7s ease-in-out infinite",
        shimmer: "shimmer 8s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
