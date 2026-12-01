
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        wine: {
          DEFAULT: "#6f102e",
          dark: "#4b071e",
          deep: "#350719",
        },
        gold: {
          DEFAULT: "#d7ad62",
          light: "#f0cd88",
        },
        ivory: "#fff8f1",
      },

      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        serif: ["Playfair Display", "serif"],
        script: ["Great Vibes", "cursive"],
      },
    },
  },

  plugins: [],
};
