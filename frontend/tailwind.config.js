/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          50: '#f4f5fb',
          900: '#0a0c14',
          950: '#05060a',
        },
        surface: {
          DEFAULT: 'rgba(18, 21, 32, 0.72)',
          border: 'rgba(148, 156, 196, 0.14)',
        },
        accent: {
          DEFAULT: '#6a5cff',
          soft: '#8c7bff',
          dim: '#4a3fc7',
        },
        signal: {
          DEFAULT: '#2fe2b0',
          soft: '#7af0ce',
        },
        ink: {
          100: '#eef0fb',
          300: '#b7bcd6',
          500: '#767c9e',
          700: '#454b68',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        glass: '0 8px 32px rgba(5, 6, 12, 0.45)',
        glow: '0 0 0 1px rgba(106, 92, 255, 0.25), 0 8px 30px rgba(106, 92, 255, 0.18)',
      },
      backgroundImage: {
        'grid-fade':
          'radial-gradient(circle at 20% -10%, rgba(106,92,255,0.18), transparent 45%), radial-gradient(circle at 90% 10%, rgba(47,226,176,0.10), transparent 40%)',
      },
      animation: {
        blink: 'blink 1.1s step-end infinite',
        'fade-up': 'fade-up 0.5s ease forwards',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
        'fade-up': {
          '0%': { opacity: 0, transform: 'translateY(8px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
