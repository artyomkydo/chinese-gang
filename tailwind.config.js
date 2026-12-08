module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#dc2626',
        secondary: '#1e40af',
        background: '#f8f4e8',
        dark: '#1f2937',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        hanzi: ['"Noto Sans SC"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}