import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        background: '#0B1220',
        surface: '#111827',
        surface2: '#17203A',
        accent: '#7C3AED',
        foreground: '#E5E7EB',
        border: '#2A344A'
      }
    }
  },
  plugins: []
};

export default config;
