/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    colors: {
      primary: '#E4DCD7',
      secondary: '#BF0D3E',
      light: '#FDF8F4',
      dark: '#393738',
      darkBlog: '#0E0D0D',
      // #131212
    },
    extend: {
     
    },
  },
  plugins: [],
}
