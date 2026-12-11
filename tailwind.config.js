/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#133C73',
          'navy-deep': '#0B1D36',
          'navy-light': '#1B4D8E',
          gold: '#E4A830',
          'gold-light': '#F4C458',
          'gold-soft': '#FDF3DC',
        },
        paper: {
          DEFAULT: '#FAF5E8',
          card: '#FFFFFF',
          border: '#E8DEC8',
          dark: '#122B4D',
          'dark-border': '#1F4172',
        },
        accent: {
          terra: '#B85A3A',
          sage: '#3D7A5A',
          'sage-soft': '#E6F2EC',
        },
        ink: {
          primary: '#112542',
          muted: '#5B6B82',
          light: '#F4EFE6',
          'light-muted': '#9EB2CC',
        },
      },
      fontFamily: {
        display: ['"Fredoka"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        arabic: ['"Amiri"', '"Noto Naskh Arabic"', 'serif'],
      },
      boxShadow: {
        card: '0 2px 10px -2px rgba(19, 60, 115, 0.07), 0 1px 3px 0 rgba(19, 60, 115, 0.04)',
        'card-hover': '0 10px 24px -4px rgba(19, 60, 115, 0.12), 0 4px 8px -2px rgba(19, 60, 115, 0.06)',
        gold: '0 4px 14px 0 rgba(228, 168, 48, 0.35)',
      },
    },
  },
  plugins: [],
};
