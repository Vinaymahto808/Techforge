/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      fontFamily: {
        black: ['Archivo Black', 'sans-serif'],
        sans: ['Darker Grotesque', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#3B82F6',
          hover: '#2563EB',
        },
        accent: '#F97316',
        bg: '#020617',
        surface: '#0F172A',
        card: '#111827',
        text: {
          main: '#F9FAFB',
          muted: '#9CA3AF',
        },
        border: {
          subtle: '#1F2937',
          strong: '#374151',
        },
        success: '#22C55E',
        warning: '#EAB308',
        error: '#EF4444',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      },
    },
  },
  plugins: [],
}