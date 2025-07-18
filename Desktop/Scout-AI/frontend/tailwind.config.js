/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-gradient-start': '#0F1E3F',
        'bg-gradient-end': '#1B274B',
        'square-blue': '#006aff',
        'square-blue-light': '#3388ff',
        'square-blue-dark': '#0052cc',
        'square-blue-50': '#e6f3ff',
        'square-blue-100': '#b3d9ff',
        'square-blue-200': '#80bfff',
        'square-blue-300': '#4da6ff',
        'square-blue-400': '#1a8cff',
        'square-blue-500': '#006aff',
        'square-blue-600': '#0052cc',
        'square-blue-700': '#003d99',
        'square-blue-800': '#002966',
        'square-blue-900': '#001433',
      },
      fontFamily: {
        sans: ['SquareSansText-Regular', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
        medium: ['SquareSansText-Medium', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
        semibold: ['SquareSansText-SemiBold', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-bg': 'linear-gradient(135deg, #ffffff 0%, #f8fafc 50%, #f1f5f9 100%)',
      },
    },
  },
  plugins: [],
} 