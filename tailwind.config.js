/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#ffffff",
        foreground: "#141413",
        muted: "#5e5d59",
        accent: "#b55331",
        secondary: "#faf9f5",
        line: "#eeece4",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        serif: ["var(--font-instrument)", "serif"],
        // Logo only
        bricolage: ["var(--font-bricolage)", "sans-serif"],
      },
    },
  },
  plugins: [],
}
