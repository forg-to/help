const plugin = require("tailwindcss/plugin");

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
        // Names Pixel UI components read
        brand: "#b55331",
        "brand-foreground": "#ffffff",
        card: "#ffffff",
        "card-foreground": "#141413",
        popover: "#ffffff",
        "popover-foreground": "#141413",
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
  plugins: [
    // Tailwind v4 names that Pixel UI components (components/ui) use
    plugin(({ addVariant, addUtilities }) => {
      addVariant("has-focus-visible", "&:has(:focus-visible)");
      addUtilities({ ".outline-hidden": { outline: "2px solid transparent", "outline-offset": "2px" } });
    }),
  ],
}
