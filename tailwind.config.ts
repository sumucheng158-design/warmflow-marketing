import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: "#FF6B35",
          amber: "#FF9A5C",
          gold: "#FFB347",
          dark: "#1A1A2E",
          deeper: "#0F0F1A",
          mid: "#16213E",
          light: "#E8E8E8",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Noto Sans TC", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Noto Serif TC", "serif"],
      },
      animation: {
        "ripple-1": "ripple 3s ease-out infinite",
        "ripple-2": "ripple 3s ease-out 1s infinite",
        "ripple-3": "ripple 3s ease-out 2s infinite",
        "float": "float 6s ease-in-out infinite",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
      },
      keyframes: {
        ripple: {
          "0%": { transform: "scale(0.5)", opacity: "0.6" },
          "100%": { transform: "scale(4)", opacity: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.5", filter: "blur(20px)" },
          "50%": { opacity: "1", filter: "blur(30px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
