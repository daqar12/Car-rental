/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        dm: ['"DM Sans"', 'sans-serif'],
        montserrat: ['Montserrat', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        'primary': '#1E40AF',
        'secondary': '#F4F6F9',
        'accent': '#FFD600',
        'dark' : '#1F2937'
      },
      container: {
        center: true,
        padding: '1rem',

      }
    },
  },
  plugins: [],
}