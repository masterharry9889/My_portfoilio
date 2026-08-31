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
        ink: '#29251d',
        'ink-deep': '#1d1a15',
        text: '#eee2ca',
        gold: '#c3a47b',
      },
    },
  },
  plugins: [],
}
