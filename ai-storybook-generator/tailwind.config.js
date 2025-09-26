
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Poppins', 'ui-sans-serif', 'system-ui'],
      },
      boxShadow: {
        'soft': '0 10px 25px rgba(0,0,0,0.08)'
      }
    },
  },
  plugins: [],
};
