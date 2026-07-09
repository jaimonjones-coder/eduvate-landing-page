import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        lab: {
          ink: "#07111f",
          panel: "#0d1b2e",
          card: "#10213a",
          line: "#23415f",
          text: "#f5f7fb",
          muted: "#b9c8da",
          cyan: "#38d5ff",
          blue: "#3b82f6",
          gold: "#f7c948",
          purple: "#a78bfa",
          teal: "#5eead4"
        }
      },
      boxShadow: {
        glow: "0 0 38px rgba(56, 213, 255, 0.18)",
        gold: "0 0 32px rgba(247, 201, 72, 0.16)"
      }
    }
  },
  plugins: []
};

export default config;
