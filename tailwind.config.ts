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
        brand: {
          primary: "#C98590",
          primaryDark: "#B96A74",
          secondary: "#F8EDEB",
          accent: "#F8EDEB",
          gold: "#D4AF37",
          goldLight: "#E9CF7A",
          dark: "#2D2D2D",
          muted: "#5C4F52",
          cream: "#F1DEDB",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        luxury: "0 20px 40px -15px rgba(201, 133, 144, 0.12)",
        gold: "0 10px 30px -10px rgba(212, 175, 55, 0.3)",
        glass: "0 8px 32px 0 rgba(201, 133, 144, 0.08)",
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
};
export default config;
