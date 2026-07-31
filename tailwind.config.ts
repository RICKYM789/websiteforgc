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
          primary: "#E91E63",
          primaryDark: "#C2185B",
          secondary: "#FF80AB",
          accent: "#FCE4EC",
          gold: "#FFB300",
          goldLight: "#FFD54F",
          dark: "#1A1A2E",
          muted: "#6B7280",
          cream: "#FFF5F7",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        luxury: "0 20px 40px -15px rgba(233, 30, 99, 0.12)",
        gold: "0 10px 30px -10px rgba(255, 179, 0, 0.3)",
        glass: "0 8px 32px 0 rgba(233, 30, 99, 0.08)",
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
