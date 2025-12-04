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
        primary: {
          DEFAULT: '#1a365d',
          light: '#2c5282',
          dark: '#0f2744',
        },
        secondary: {
          DEFAULT: '#e53e3e',
          light: '#fc8181',
          dark: '#c53030',
        },
        accent: {
          DEFAULT: '#38b2ac',
          light: '#81e6d9',
          dark: '#2c7a7b',
        },
      },
    },
  },
  plugins: [],
};
export default config;
