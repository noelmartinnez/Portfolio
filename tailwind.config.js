/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  mode: "jit",
  theme: {
    extend: {
      colors: {
        paper: "var(--paper)",
        card: "var(--card)",
        ink: "var(--ink)",
        "ink-2": "var(--ink-2)",
        mute: "var(--mute)",
        faint: "var(--faint)",
        soft: "var(--soft)",
        // Alias temporales hasta la Fase 9 (apuntan a los tokens nuevos).
        primary: "var(--paper)",
        secondary: "var(--mute)",
        tertiary: "var(--soft)",
        "black-100": "var(--soft)",
        "black-200": "var(--soft)",
        "white-100": "var(--ink)",
      },
      fontFamily: {
        sans: "var(--font-sans)",
        mono: "var(--font-mono)",
        serif: "var(--font-serif)",
      },
      boxShadow: {
        card: "var(--lift)",
      },
      screens: {
        xs: "450px",
      },
    },
  },
  plugins: [],
};
