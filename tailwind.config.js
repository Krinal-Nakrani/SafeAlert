/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        emergency: {
          DEFAULT: '#DC2626',
          dark: '#991B1B',
          light: '#F87171',
        },
        safe: {
          DEFAULT: '#059669',
          dark: '#065F46',
          light: '#34D399',
        }
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
