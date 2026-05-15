/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html","./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#f42c37',
        secondary: '#FBBF24',
         secondary1: "#ed9800",
        accent: '#10B981',
        background: '#F3F4F6',
        textprimary: '#111827',
        textsecondary: '#6B7280',
    },
    container: {
      center: true,
      padding:{
        DEFAULT: '1rem',
        sm: '2rem',
        lg: '4rem',
        xl: '5rem',
        '2xl': '6rem',
      }
    },
      }
    },

  plugins: [],
}