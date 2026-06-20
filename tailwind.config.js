/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#1a1a2e',
          light: '#16213e',
        },
        indigo: {
          DEFAULT: '#4f46e5',
        },
        emerald: {
          DEFAULT: '#10b981',
        },
      },
    },
  },
  plugins: [],
}
