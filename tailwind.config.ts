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
        go: {
          bg: "#F6F7F9",
          surface: "#FFFFFF",
          surfaceAlt: "#F1F3F6",
          charcoal: "#14181F",
          ink: "#1E2430",
          muted: "#64748B",
          border: "#E5E7EB",
          lime: "#84CC16",
          limeBright: "#A3E635",
          limeSoft: "#ECFCCB",
          gold: "#D4A843",
          goldSoft: "#FEF7E6",
        },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "Inter", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        display: ["var(--font-montserrat)", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 3px rgba(15, 23, 42, 0.05), 0 4px 16px rgba(15, 23, 42, 0.04)",
        "card-hover":
          "0 6px 20px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(15, 23, 42, 0.04)",
        toolbar: "0 2px 10px rgba(15, 23, 42, 0.06)",
      },
    },
  },
  plugins: [],
};

export default config;
