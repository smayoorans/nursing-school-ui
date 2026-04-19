/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#edf7f8',
          100: '#d2ecef',
          200: '#a9dbe0',
          300: '#76c1cb',
          400: '#46a4b4',
          500: '#2c8898',
          600: '#276f81',
          700: '#245a69',
          800: '#234b56',
          900: '#213f48'
        },
        accent: {
          50: '#f4f8ff',
          100: '#e8f0ff',
          200: '#cdddff',
          300: '#a6c0ff',
          400: '#7699ff',
          500: '#4f72f2',
          600: '#3d57d6',
          700: '#3346ad',
          800: '#2f3f8a',
          900: '#2b396d'
        }
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(26, 46, 65, 0.25)'
      },
      fontFamily: {
        sans: ['Manrope', 'Segoe UI', 'sans-serif']
      }
    }
  },
  plugins: []
};
