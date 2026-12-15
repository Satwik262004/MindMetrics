export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'] },
      colors: { ink: '#0f2a33', teal: { 50: '#effaf9', 100: '#d5f2ef', 500: '#14a39a', 600: '#0f8a83', 700: '#0d6f6a' } },
    },
  },
  plugins: [],
}
