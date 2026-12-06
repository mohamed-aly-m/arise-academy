/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Cairo', 'Inter', 'system-ui', 'sans-serif'],
        en: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        arise: {
          bg: '#0b1021',
          card: '#131a33',
          cardHover: '#192244',
          border: '#242f57',
        },
      },
    },
  },
  plugins: [],
};
