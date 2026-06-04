import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        surface: "#FFFFFF",
        muted: "#F5F5F5",
        text: "#1F2937",
        subtext: "#4B5563",
        heading: "#111827",
        accent: "#DC2626",
        accentHover: "#B91C1C",
        borderSoft: "#E5E7EB"
      }
    }
  },
  plugins: []
};

export default config;
