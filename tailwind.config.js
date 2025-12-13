// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // IMPORTANT: This line tells Tailwind where to find your classes
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}