/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Shringarika Fancy Brand Colors
        primary: {
          DEFAULT: '#F8E7EB',
          light: '#FCEEF0',
          dark: '#E8D0D6',
        },
        secondary: {
          DEFAULT: '#D98CA0',
          light: '#E8A8B8',
          dark: '#C47288',
        },
        accent: {
          DEFAULT: '#702C46',
          light: '#8B3E5A',
          dark: '#552237',
        },
        background: {
          DEFAULT: '#FFFDF9',
          warm: '#FFF8F0',
        },
        text: {
          DEFAULT: '#282328',
          light: '#5A5258',
          muted: '#8A8288',
        },
        gold: {
          DEFAULT: '#C7A46A',
          light: '#D8BC8A',
          dark: '#B08F55',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'spin-slow': 'spin 3s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(112, 44, 70, 0.08), 0 10px 20px -2px rgba(112, 44, 70, 0.05)',
        'medium': '0 4px 25px -5px rgba(112, 44, 70, 0.1), 0 10px 30px -5px rgba(112, 44, 70, 0.08)',
        'elegant': '0 10px 40px -10px rgba(112, 44, 70, 0.15)',
        'gold': '0 4px 20px -4px rgba(199, 164, 106, 0.3)',
      },
    },
  },
  plugins: [],
}
