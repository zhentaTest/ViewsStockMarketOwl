/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Korean stock market colors: RED = UP, BLUE = DOWN
        'stock-up': '#EF4444',
        'stock-down': '#3B82F6',
      },
    },
  },
  plugins: [],
}
