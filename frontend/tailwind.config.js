export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'] },
      colors: { dk: { bg: '#0B1220', alt: '#111827', card: '#172033', text: '#F8FAFC', mute: '#94A3B8', blue: '#60A5FA', teal: '#2DD4BF', border: '#263449' }, ink: '#0f2a33', teal: { 50: '#effaf9', 100: '#d5f2ef', 500: '#14a39a', 600: '#0f8a83', 700: '#0d6f6a' } },
    },
  },
  plugins: [],
}
