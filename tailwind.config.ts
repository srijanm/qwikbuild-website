import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: "#007745",
        "sage-wash": "#F4F6F3",
        "sage-surface": "#EAECE8",
        "warm-black": "#1C1814",
        "deep-dark": "#141210",
        "surface-dark": "#221F1C",
        elevated: "#352F2A",
        "warm-mid": "#5C5448",
        stone: "#9A9084",
        "cool-light": "#BCC0BA",
        "off-white": "#F0EAE0",
        teal: "#2BA8A8",
        cobalt: "#4464D9",
        "signal-red": "#E34E34",
        gold: "#F2A93B",
        // Semantic aliases
        "text-primary": "#1C1814",
        "text-secondary": "#9A9084",
        "text-muted": "#BCC0BA",
        surface: "#EAECE8",
        border: "rgba(28, 24, 20, 0.08)",
      },
      fontFamily: {
        display: ['"PP Mori"', "system-ui", "sans-serif"],
        body: ['"PP Neue Montreal"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      borderRadius: {
        button: "10px",
        card: "16px",
        container: "20px",
      },
      maxWidth: {
        container: "1280px",
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        float: "float 3s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
