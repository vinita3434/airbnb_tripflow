/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Nunito Sans', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Airbnb Rausch primary (#FF5A5F) and web red (#FF385C)
        airbnb: {
          DEFAULT: '#FF5A5F',
          primary: '#FF5A5F',
          primaryHover: '#E31C5F',
          light: '#FFEBEE',
        },
        // Airbnb neutrals
        airbnbBlack: '#222222',
        airbnbGray: '#484848',
        airbnbGrayLight: '#717171',
        airbnbGrayLighter: '#EBEBEB',
        airbnbGrayLightest: '#F7F7F7',
      },
      borderRadius: {
        airbnb: '50%', // for pills; cards use rounded-xl
      },
      boxShadow: {
        airbnb: '0 6px 20px rgba(0, 0, 0, 0.08)',
        airbnbHover: '0 6px 24px rgba(0, 0, 0, 0.12)',
      },
    },
  },
  plugins: [],
}
