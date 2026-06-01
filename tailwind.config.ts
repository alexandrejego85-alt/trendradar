import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        radar: {
          ink: "#070A12",
          panel: "#0D1220",
          line: "#1E2A3E",
          mint: "#4DE1B6",
          amber: "#F6C177",
          coral: "#FF7A90"
        }
      },
      boxShadow: {
        glow: "0 22px 70px rgba(77, 225, 182, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
