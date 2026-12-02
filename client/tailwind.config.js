/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Fraunces"', 'Georgia', 'serif'],
      },
      colors: {
        sand: {
          50: '#FAF7F2',
          100: '#F4EFE6',
          200: '#E8DEC8',
        },
        ocean: {
          600: '#0F766E',
          700: '#0B5B57',
          800: '#084243',
          900: '#042B2E',
        },
        coral: {
          500: '#EA580C',
          600: '#C2410C',
        },
      },
    },
  },
  plugins: [],
};
