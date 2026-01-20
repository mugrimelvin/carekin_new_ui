import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#003F7F',
        secondary: '#FF1493',
        'light-blue': '#3B82F6',
        'light-pink': '#FFF0F8',
        'light-purple': '#F0E6FF',
      },
      fontSize: {
        '2xs': '0.625rem',
      },
    },
  },
  plugins: [],
} satisfies Config;
