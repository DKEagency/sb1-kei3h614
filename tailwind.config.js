/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'poker-black': '#121212',
        'poker-dark': '#1E1E1E',
        'poker-red': '#E31836',
        'poker-gold': '#D4AF37',
        'poker-white': '#F5F5F5',
        'poker-gray': '#333333',
      },
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
        roboto: ['Roboto Condensed', 'sans-serif'],
      },
      backgroundImage: {
        'hero-pattern': "url('https://images.unsplash.com/photo-1606167668584-78701c57f13d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')",
        'card-pattern': "url('https://images.unsplash.com/photo-1541278107931-e006523892df?ixlib=rb-1.2.1&auto=format&fit=crop&w=1951&q=80')",
      },
    },
  },
  plugins: [],
};