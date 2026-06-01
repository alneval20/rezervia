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
        white: "#FAFBFD",
        black: "#050914",
        ink: "#111827",
        smoke: "#E8EBF0",
        pearl: "#F4F6FA",
        linen: "#C7CDD8",
        platinum: "#D6DCE5",
        clay: "#0B1F3A",
        sage: "#102544"
      },
      boxShadow: {
        premium: "0 30px 90px rgba(11, 31, 58, 0.18)",
        soft: "0 16px 46px rgba(11, 31, 58, 0.1)"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"]
      }
    }
  },
  plugins: []
};

export default config;
