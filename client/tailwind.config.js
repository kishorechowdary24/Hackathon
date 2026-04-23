/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        panel: '#111827',
        panelLight: '#1f2937'
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(120deg, #6d28d9 0%, #2563eb 100%)'
      }
    }
  },
  darkMode: 'class',
  plugins: []
};
