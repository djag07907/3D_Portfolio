// <!-- -----------------------------------------------------------------
// @copyright    (C) 2023 SoAS
// @file         App.jsx
// @author       Daniel Alvarez <josamogax@gmail.com>
// @brief        Portfolio main app file.
// @details
// ------------------------------------------------------------------ -->

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  mode: "jit",
  theme: {
    extend: {
      colors: {
        primary: "#0E0C16",
        "surface-alt": "#13101E",
        surface: "#181426",
        "surface-elevated": "#211C33",
        secondary: "#9F9AB2",
        "white-100": "#F5F4F8",
        gengar: "#7C3AED",
        "gengar-bright": "#8B5CF6",
        "gengar-soft": "#A78BFA",
        "gengar-eye": "#E11D48",
      },
      boxShadow: {
        soft: "0 16px 40px -16px rgba(0, 0, 0, 0.7)",
        "soft-lg": "0 24px 60px -16px rgba(124, 58, 237, 0.22)",
      },
      screens: {
        xs: "450px",
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Plus Jakarta Sans",
          "sans-serif",
        ],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
