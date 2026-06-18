/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#1e1e1e',
          red: '#5f0404',
          cream: '#fef8ef',
          muted: '#c8b89a',
        },
        health: {
          green: '#2d6a4f',
          yellow: '#e9c46a',
          red: '#c1121f',
          purple: '#7b2d8e',
          orange: '#e76f51',
        },
      },
      fontFamily: {
        heading: ['"League Spartan"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
