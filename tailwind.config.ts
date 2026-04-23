import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#f7f1e8",
          sand: "#eee2cf",
          gold: "#b98d39",
          ink: "#24180f",
          wine: "#6a2230"
        }
      },
      boxShadow: {
        soft: "0 15px 40px rgba(36, 24, 15, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
