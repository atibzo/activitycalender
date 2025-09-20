
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: { rubik: ['Rubik', 'sans-serif'] },
      colors: { zostel: { 600: '#f1563f' } },
      boxShadow: {
        'card-soft': '0 6px 28px rgba(0,0,0,0.06)',
        'summary': '0 10px 30px rgba(0,0,0,0.08)'
      },
      borderRadius: { 'xxl': '22px' }
    }
  },
  plugins: []
};
