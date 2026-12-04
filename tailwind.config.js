/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./pages/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        mono: ['var(--font-jetbrains)', '"JetBrains Mono"', 'monospace'],
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        cyber: {
          950: '#101f36',
          900: '#152940',
          800: '#243e5c',
          700: '#344e69',
          600: '#435c75',
          500: '#566d85',
          400: '#a4bad2',
          300: '#bdcfe2',
          200: '#d1dfed',
          100: '#e4eef9',
          50: '#f4f8fc',
          accent: 'rgb(var(--accent-rgb) / <alpha-value>)',
          'accent-hover': '#2574b4',
          cta: '#1656a5',
          'cta-dark': '#124785',
        },
      },
      boxShadow: {
        'neon-cyan': '0 0 20px rgba(56, 189, 248, 0.4)',
      },
      animation: {
        float: 'float 3s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(56, 189, 248, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(56, 189, 248, 0.5)' },
        },
      },
      borderRadius: {
        xl: '16px',
        '2xl': '24px',
      },
    },
  },
  plugins: [],
};
