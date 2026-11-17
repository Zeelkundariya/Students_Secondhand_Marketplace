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
          // Primary Brand: Deep Royal Mulberry
          primary: "#4A1525",
          "primary-hover": "#380F1C",
          "primary-light": "#F4EAEF",

          // Accent / Highlights: Warm Tuscan Apricot
          accent: "#E0876A",
          "accent-hover": "#C97255",
          "accent-light": "#FDF1ED",

          // Backward-compatible aliases
          burgundy: "#4A1525",
          "burgundy-hover": "#380F1C",
          "burgundy-light": "#F4EAEF",
          pink: "#E0876A",

          // Canvas & Surfaces
          bg: "#FAF7F5",
          surface: "#FFFFFF",
          border: "#E8DFDC",

          // Typography
          text: "#24181B",
          muted: "#6E5D61",

          // Status colors
          success: "#3E7B54",
          danger: "#BD3B3B",
        },
      },
    },
  },
  plugins: [],
};
