/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#fdf6ee',
          100: '#fbebd5',
          200: '#f6d4ab',
          300: '#efb676',
          400: '#e89248',
          500: '#e27328',
          600: '#d45c1e',
          700: '#b0441a',
          800: '#8c371c',
          900: '#722f19',
          950: '#3d160a',
        },
        earth: {
          50:  '#f7f5f2',
          100: '#eeeae3',
          200: '#ddd5c5',
          300: '#c7ba9f',
          400: '#ae9b76',
          500: '#9e875f',
          600: '#917853',
          700: '#786346',
          800: '#62503c',
          900: '#504233',
          950: '#2a221a',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
