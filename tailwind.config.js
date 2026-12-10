/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0b0b0b",
        offwhite: "#f5f2ec",
        beige: "#d9cbb4",
        cream: "#efe6d4",
        brown: "#3b2a20",
        charcoal: "#2b2b2b",
        olive: "#5a6038",
        volt: "#ff5a1f",
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
        mono: ['"Space Grotesk"', "ui-monospace", "monospace"],
      },
      letterSpacing: { wider2: "0.28em" },
    },
  },
  plugins: [],
};
