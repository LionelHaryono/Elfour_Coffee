/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'coffee-dark': 'var(--coffee-dark)',
        'coffee-medium': 'var(--coffee-medium)',
        'coffee-light': 'var(--coffee-light)',
        'cream': 'var(--cream)',
        'coffee-accent': 'var(--coffee-accent)',
        'warm-white': 'var(--warm-white)',
        'text-dark': 'var(--text-dark)',
        'text-light': 'var(--text-light)',
      },
      fontFamily: {
        playfair: ['var(--font-playfair)'],
        inter: ['var(--font-inter)'],
      },
    },
  },
  plugins: [],
};