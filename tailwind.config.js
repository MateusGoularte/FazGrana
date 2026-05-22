/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx,mdx}',
    './components/**/*.{js,jsx,ts,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0d0d0d',
        surface: '#1a1a1a',
        'surface-2': '#222222',
        accent: '#00e5a0',
        'accent-alt': '#7c3aed',
        text: '#f0f0f0',
        muted: '#888888',
        border: '#2a2a2a',
      },
      fontFamily: {
        display: ['Syne', 'system-ui', 'sans-serif'],
        body: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(2.2rem, 5vw, 3.5rem)', { lineHeight: '1.15' }],
        'display-lg': ['clamp(1.6rem, 3.5vw, 2.4rem)', { lineHeight: '1.2' }],
        'display-md': ['clamp(1.2rem, 2.5vw, 1.6rem)', { lineHeight: '1.25' }],
      },
      borderRadius: {
        card: '14px',
      },
      boxShadow: {
        card: '0 4px 24px rgba(0,0,0,0.4)',
        glow: '0 0 0 1px #00e5a0, 0 8px 32px rgba(0,229,160,0.1)',
      },
      backgroundImage: {
        'hero-glow':
          'radial-gradient(circle at 50% -10%, rgba(0,229,160,0.08) 0%, transparent 60%)',
        'accent-glow':
          'radial-gradient(circle, rgba(0,229,160,0.12) 0%, transparent 70%)',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
      },
    },
  },
  plugins: [],
};
