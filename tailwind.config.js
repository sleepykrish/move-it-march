/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#1B3A6B',
          gold: '#F7C61C',
          bg: '#F0F4FF',
        },
        milestone: {
          bronze: '#CD7F32',
          silver: '#A8A9AD',
          gold: '#FFD700',
          platinum: '#9DB4C0',
        },
      },
    },
  },
  plugins: [],
}

