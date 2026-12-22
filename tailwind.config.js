/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { red: '#E60012', 'red-dark': '#C2000F', black: '#171717', charcoal: '#333333', grey: '#F5F5F5' },
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans Variable"', '"Inter Variable"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(23,23,23,0.04), 0 8px 24px -12px rgba(23,23,23,0.12)',
        lift: '0 2px 4px rgba(23,23,23,0.05), 0 18px 40px -16px rgba(23,23,23,0.22)',
      },
    },
  },
  plugins: [],
}
