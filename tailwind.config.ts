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
        terracotta: {
          50: '#fdf6f3',
          100: '#fce8e0',
          200: '#f9d1c0',
          300: '#f5b09a',
          400: '#f08b70',
          500: '#eb6a4d',
          600: '#cc523b',
          700: '#a94030',
          800: '#89352d',
          900: '#702e2b',
        },
        cream: {
          50: '#fdfdfd',
          100: '#f9f9f7',
          200: '#f3f3f0',
          300: '#e9e9e5',
          400: '#dcdcd6',
          500: '#c9c9c1',
          600: '#b1b0a7',
          700: '#97968c',
          800: '#7e7d73',
          900: '#69665e',
        },
        gold: {
          50: '#fffdf5',
          100: '#fffce6',
          200: '#fff9c8',
          300: '#fff5a3',
          400: '#fff075',
          500: '#ffeb47',
          600: '#ffd830',
          700: '#f5c21f',
          800: '#d4a818',
          900: '#b49116',
        },
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'serif'],
        sans: ['var(--font-inter)', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 3s infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
