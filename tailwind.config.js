/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#098747', // Warna hijau utama (mirip green-600)
          hover: '#087B41',   // Warna hijau saat disentuh (mirip green-700)
        },
      },
    },
  },
  plugins: [],
}