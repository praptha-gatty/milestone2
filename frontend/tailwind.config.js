/** @type {import('tailwindcss').Config} */
export default {
  prefix: 'tw-',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  corePlugins: { preflight: false },
  theme: { extend: { colors: { medivault: { 50: '#eef8f5', 600: '#087e70', 700: '#06685d', 900: '#153c39' } } } },
  plugins: [],
};
