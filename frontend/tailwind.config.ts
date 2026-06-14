import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#07090d",
        panel: "rgba(17, 24, 39, 0.72)",
        line: "rgba(255, 255, 255, 0.12)",
        brand: "#6ee7b7",
        cyan: "#67e8f9",
        coral: "#fb7185",
      },
      boxShadow: {
        glow: "0 0 80px rgba(103, 232, 249, 0.18)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;

