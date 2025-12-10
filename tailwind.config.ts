import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "var(--color-brand)",
          subtle: "var(--color-brand-subtle)",
        },
      },
    },
  },
  plugins: [],
};

export default config;
