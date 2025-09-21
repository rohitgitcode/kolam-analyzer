/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'kolam': {
          'maroon': '#7A2F2F',
          'turmeric': '#D6A400',
          'indigo': '#3B4C9B',
          'white': '#FFFFFF',
          'cream': '#F7F2EA',
          'sand': '#E9DFC9',
          'shadow': '#1F1A17',
          'glow': '#FFEDD5',
          'vermilion': '#E34234',
          'peacock': '#007BA7',
          'leaf': '#2E8B57',
          'purple': '#5B2C83',
          'deepViolet': '#2B1647',
          'nightMaroon': '#3A0F14',
          'emerald': '#0F6D44',
          'gold': '#F2C14E',
        },
        'ink': '#2F2A26'
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'serif': ['Playfair Display', 'serif'],
      },
      backgroundImage: {
        'geometric': "url('data:image/svg+xml,%3Csvg width=\"56\" height=\"56\" viewBox=\"0 0 56 56\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"%23E9DFC9\" fill-opacity=\"0.35\"%3E%3Ccircle cx=\"8\" cy=\"8\" r=\"1\"/%3E%3Ccircle cx=\"28\" cy=\"8\" r=\"1\"/%3E%3Ccircle cx=\"48\" cy=\"8\" r=\"1\"/%3E%3Ccircle cx=\"8\" cy=\"28\" r=\"1\"/%3E%3Ccircle cx=\"28\" cy=\"28\" r=\"1\"/%3E%3Ccircle cx=\"48\" cy=\"28\" r=\"1\"/%3E%3Ccircle cx=\"8\" cy=\"48\" r=\"1\"/%3E%3Ccircle cx=\"28\" cy=\"48\" r=\"1\"/%3E%3Ccircle cx=\"48\" cy=\"48\" r=\"1\"/%3E%3C/g%3E%3C/svg%3E')",
        'rangoli': 'linear-gradient(135deg, rgba(214,164,0,0.07), rgba(58,76,155,0.07))',
        'festival': 'radial-gradient(circle at 20% 20%, rgba(227,66,52,0.1), transparent 40%), radial-gradient(circle at 80% 30%, rgba(0,123,167,0.1), transparent 45%), radial-gradient(circle at 30% 80%, rgba(46,139,87,0.1), transparent 45%)'
      }
      ,
      keyframes: {
        fadeIn: { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        scaleIn: { '0%': { transform: 'scale(0.98)' }, '100%': { transform: 'scale(1)' } },
        dash: {
          '0%': { 'stroke-dashoffset': 300 },
          '100%': { 'stroke-dashoffset': 0 }
        },
        spinSlow: { '0%': { transform: 'rotate(0deg)' }, '100%': { transform: 'rotate(360deg)' } },
        pulseSoft: { '0%': { transform: 'scale(1)', opacity: 0.9 }, '50%': { transform: 'scale(1.04)', opacity: 1 }, '100%': { transform: 'scale(1)', opacity: 0.9 } }
      },
      animation: {
        'fade-in': 'fadeIn 600ms ease-out both',
        'scale-in': 'scaleIn 300ms ease-out both',
        'line-draw': 'dash 1200ms ease-in-out both',
        'spin-slow': 'spinSlow 12s linear infinite',
        'pulse-soft': 'pulseSoft 2.4s ease-in-out infinite'
      }
    },
  },
  plugins: [],
}

