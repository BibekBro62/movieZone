/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        pumpkin: {
          DEFAULT: '#FF7518',
          50: '#FFF2E8',
          100: '#FFE6D3',
          200: '#FFC8A3',
          300: '#FFA973',
          400: '#FF8B43',
          500: '#FF7518',
          600: '#DB5F0B',
          700: '#B84F0B',
          800: '#943F0A',
          900: '#703008',
        },
        beige: {
          50: '#FBF7F2',
          100: '#F5EFE7',
          200: '#EDE2D3',
          300: '#E4D3BC',
        },
        dark: {
          900: '#0F0F10',
          800: '#17181A',
          700: '#1F2124',
          600: '#2A2D31',
        }
      },
      boxShadow: {
        soft: '0 8px 20px rgba(0,0,0,0.06)',
      },
      borderRadius: {
        xl: '1rem',
      },
    },
  },
  plugins: [],
}
