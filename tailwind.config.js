/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
       fontFamily: {
        base: ['Quicksand', 'Poppins', 'Roboto', 'sans-serif'],
      },
      colors: {
        textBase: '#34314c',       // rgb(52, 49, 76)
        backgroundBase: '#ffffff',
        darkIndigo: 'rgb(255, 255, 255)',// rgb(255, 255, 255)
      },
    },
  },
  plugins: [],
}
