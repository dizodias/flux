/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'San Francisco', 'system-ui', 'sans-serif'], //
      },
      colors: {
        // Paleta Neon Aurora
        aurora: {
          purple: '#7c3aed', // Violet-600
          cyan: '#06b6d4',   // Cyan-500
          pink: '#db2777',   // Pink-600
          bg: '#0f172a',     // Slate-900 (Fundo profundo)
        },
        // Cores Semânticas (para o Dashboard)
        glass: {
          border: 'rgba(255, 255, 255, 0.2)', //
          surface: 'rgba(255, 255, 255, 0.1)', //
          highlight: 'rgba(255, 255, 255, 0.05)',
        }
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)', //
        'neon': '0 0 20px rgba(124, 58, 237, 0.5)',
      },
      animation: {
        'blob': 'blob 5s infinite', // Animação
        'fade-in': 'fadeIn 0.5s ease-out forwards',
      },
      keyframes: {
        blob: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.2)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.8)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      },
    },
  },
  plugins: [],
}