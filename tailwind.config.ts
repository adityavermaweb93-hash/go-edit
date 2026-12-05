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
        sds: {
          black: "#07090C",
          dark: "#0C0F14",
          charcoal: "#141820",
          steel: "#1E2430",
          navy: "#101C2C",
          navyLight: "#1b2d45",
          yellow: "#F5B92E",
          yellowHover: "#e0a61d",
          grey: "#F4F5F7",
          light: "#E5E7EB",
          muted: "#9CA3AF",
          border: "#262C38",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
