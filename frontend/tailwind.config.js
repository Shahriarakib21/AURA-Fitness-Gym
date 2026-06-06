/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neonGreen: {
          DEFAULT: '#39FF14',
          dim: '#2ecc71',
          bright: '#ccff00',
        },
        electricBlue: {
          DEFAULT: '#00E5FF',
          dim: '#00B0FF',
        },
        darkBg: '#09090b',
        cardBg: '#18181b',
        borderGray: '#27272a',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        montserrat: ['Montserrat', 'sans-serif'],
      },
      backgroundImage: {
        'radial-gradient': 'radial-gradient(circle, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
