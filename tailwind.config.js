/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        campus: {
          burgundy: "#702C3B",
          "burgundy-hover": "#57212E",
          "burgundy-light": "#F3E5E8",
          pink: "#D99AA5",
          bg: "#FAF1ED",
          surface: "#FFFFFF",
          text: "#292326",
          muted: "#74666B",
          border: "#E9DDE0",
          success: "#63866B",
          danger: "#B94B55",
        },
      },
    },
  },
  plugins: [],
};
