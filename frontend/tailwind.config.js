/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#0b1120',
        surface: '#020617',
        surfaceMuted: '#0f172a',
        primary: '#2563eb',
        primarySoft: '#1d4ed8',
        accent: '#22c55e',
        accentSoft: '#16a34a',
        borderSubtle: '#1e293b',
      },
    },
  },
  plugins: [],
};

