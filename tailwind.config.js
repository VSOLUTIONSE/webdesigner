/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    maxWidth: {
      container: "1440px",
      contentContainer: "1140px",
      containerSmall: "1024px",
      containerxs: "900px",
    },
    extend: {
      screens: {
        xs: "320px",
        sm: "375px",
        sml: "500px",
        md: "667px",
        mdl: "768px",
        lg: "960px",
        lgl: "1024px",
        xl: "1280px",
      },
      colors: {
         bodyColor: "#0b0d0c",
         textGold: "#b7e35b",
         textGreen: "#b7e35b",
         textLight: "#edf2e8",
         textDark: "#9ca69d",
         hoverColor: "rgba(183,227,91,0.12)",
      },
      fontFamily: {
         bodyFont: ["var(--font-manrope)", "sans-serif"],
         titleFont: ["var(--font-manrope)", "sans-serif"],
      },
      boxShadow: {
        navbarShadow: " 0 10px 30px -10px rgba(2,12,27,0.7)",
      },
    },
  },
  plugins: [require("tailwind-scrollbar")],
};
