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
        reunion: {
          blue: '#0066CC',
          green: '#00A550',
          red: '#E63946',
          yellow: '#FFB703',
          sand: '#F4E8D8',
        }
      }
    },
  },
  plugins: [],
}
