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
        primary: "#2563EB", // Electric Blue from logo arrow
        secondary: "#0F172A", // Deep Navy from logo letter 'K'
        accent: "#3B82F6", // Lighter Cyan/Blue for gradients
      },
    },
  },
  plugins: [],
};

export default config;
