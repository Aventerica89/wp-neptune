/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand colors matching ACSS tokens
        'brand-primary': '#dc2626', // red-600
        'brand-secondary': '#f59e0b', // amber-500
        'brand-base-dark': '#1e3a8a', // blue-900
        'brand-base': '#3b82f6', // blue-500
      },
    },
  },
  plugins: [],
};
