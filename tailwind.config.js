/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mate: {
          brown: '#704F34', // Marrón mate (Calabaza/Algarrobo)
          brownDark: '#4A3423',
          green: '#1E3B29', // Verde oscuro (similar Bahia Mates pero más oscuro)
          greenDark: '#12251A',
          cream: '#F7F4F0', // Fondo limpio
          creamDark: '#EAE1D3',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      }
    },
  },
  plugins: [],
}
