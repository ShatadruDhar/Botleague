/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0D0D0D',
        alt: '#111111',
        'alt-2': '#1A1A1A',
        accent: '#FF3B00',
        secondary: '#AAAAAA',
        highlight: '#FFD700',
        card: '#1C1C1C',
        border: '#2A2A2A',
        input: '#1A1A1A',
        'input-border': '#333333',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Orbitron', 'Inter', 'sans-serif'],
      },
      maxWidth: {
        container: '1280px',
      },
    },
  },
  plugins: [],
};
