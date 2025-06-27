/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'xs': '475px',
      },
      colors: {
        brand: {
          blue: '#006AFF',
          'blue-hover': '#0055CC',
          'blue-light': '#E6F0FF',
          'blue-lighter': '#F5F9FF',
          green: '#00B67A',
          yellow: '#FFCF01',
          red: '#EB5757',
          'button-green': '#B1FF00',
        },
        square: {
          black: '#1D1D1D',
          'gray-dark': '#4A4A4A',
          gray: '#8E8E93',
          'gray-light': '#D8D8D8',
          'gray-lighter': '#F7F7F7',
          white: '#FFFFFF',
        },
        // G2-inspired sophisticated palette
        g2: {
          'true-black': '#000000',
          'charcoal': '#0F0F0F',
          'dark-gray': '#1A1A1A',
          'medium-gray': '#666666',
          'light-gray': '#CCCCCC',
          'ultra-light': '#F8F8F8',
          'pure-white': '#FFFFFF',
          'accent-line': '#E5E5E5',
        },
        'bg-color': '#FFFFFF',
        'card-bg': '#FFFFFF',
        'field-bg': '#F8F8F8',
        'text-dark': '#0F0F0F',
        'text-light': '#666666',
        'card-border': '#E5E5E5',
        'divider': '#E5E5E5',
      },
      fontFamily: {
        sans: ['"SquareSansText-Regular"', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Open Sans', 'Helvetica Neue', 'sans-serif'],
      },
      fontSize: {
        // G2-inspired typography scale
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1.1' }],
        '6xl': ['3.75rem', { lineHeight: '1.1' }],
        '7xl': ['4.5rem', { lineHeight: '1.1' }],
      },
      fontWeight: {
        thin: '100',
        extralight: '200',
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
        extrabold: '800',
        black: '900',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        'xxl': '48px',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      boxShadow: {
        'sm': '0 1px 3px rgba(0, 0, 0, 0.1)',
        'md': '0 4px 6px rgba(0, 0, 0, 0.05), 0 1px 3px rgba(0, 0, 0, 0.1)',
        'lg': '0 10px 15px rgba(0, 0, 0, 0.05), 0 4px 6px rgba(0, 0, 0, 0.05)',
      },
    },
  },
  plugins: [],
} 