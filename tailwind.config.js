/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        void: '#07080a',
        surface: '#0e1013',
        elevated: '#15181c',
        ink: '#ededf0',
        signal: '#ff5a1f',
        holo: '#31a8ff',
        hairline: 'rgba(237, 237, 240, 0.12)',
      },
      fontFamily: {
        display: ['"Big Shoulders"', '"Big Shoulders Display"', 'sans-serif'],
        sans: ['"Switzer"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      maxWidth: {
        stage: '1520px',
      },
    },
  },
  plugins: [],
};
