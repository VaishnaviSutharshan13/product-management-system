import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0F4C81',
        accent: '#E8F1F8',
      },
    },
  },
  plugins: [],
};

export default config;
