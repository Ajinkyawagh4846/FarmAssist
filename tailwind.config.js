/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'gov-blue': '#1e40af',
        'gov-green': '#059669',
        'gov-light-green': '#d1fae5',
        'gov-orange': '#ea580c',
        'gov-saffron': '#f97316',
        'gov-white': '#ffffff',
        'gov-gray': '#6b7280',
        'gov-light-gray': '#f3f4f6'
      },
      fontFamily: {
        'malayalam': ['Noto Sans Malayalam', 'sans-serif'],
        'sans': ['Inter', 'system-ui', 'sans-serif']
      }
    },
  },
  plugins: [],
}
