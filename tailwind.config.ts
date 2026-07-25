import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        pastel: {
          pink: '#FFD1DC',
          pinkDark: '#FF9AA2',
          yellow: '#FFECB3',
          yellowDark: '#FFE082',
          green: '#C8E6C9',
          greenDark: '#81C784',
          blue: '#B39DDB',
          sky: '#E0F7FA',
          skyDark: '#80DEEA',
          purple: '#E1BEE7',
          orange: '#FFCC80',
          cream: '#FFF9E6',
        },
      },
      keyframes: {
        bounceCustom: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-5deg)' },
          '50%': { transform: 'rotate(5deg)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-8px) rotate(2deg)' },
        },
        cloudFloat: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100vw)' },
        },
        popIn: {
          '0%': { transform: 'scale(0.5)', opacity: '0' },
          '80%': { transform: 'scale(1.1)', opacity: '1' },
          '100%': { transform: 'scale(1)' },
        },
        floatUp: {
          '0%': { transform: 'translateY(0) scale(0.8)', opacity: '1' },
          '100%': { transform: 'translateY(-60px) scale(1.2)', opacity: '0' },
        },
      },
      animation: {
        'bounce-custom': 'bounceCustom 1.2s infinite ease-in-out',
        'wiggle': 'wiggle 0.3s ease-in-out infinite',
        'float-slow': 'floatSlow 4s ease-in-out infinite',
        'cloud-float': 'cloudFloat 35s linear infinite',
        'pop-in': 'popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
        'float-up': 'floatUp 1s ease-out forwards',
      },
    },
  },
  plugins: [],
};
export default config;
