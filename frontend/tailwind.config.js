/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#245BDB',
        secondary: '#12A89D',
        background: '#F5F8FC',
        success: '#16A36A',
        danger: '#DC2626',
        warning: '#F59E0B',
      },
    },
  },
  plugins: [],
}
