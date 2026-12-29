import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FAFBF8",
        ink: "#1F2A5C",
        grid: "#9DBFA8",
        correction: "#D7352A"
      }
    }
  },
  plugins: []
};

export default config;
