/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // Values live as CSS variables in src/index.css.
      colors: {
        primary: {
          DEFAULT: "var(--color-primary)",
          dark: "var(--color-primary-dark)",
        },
        accent: "var(--color-accent)",
        ink: "var(--color-ink)",
        muted: "var(--color-muted)",
        line: "var(--color-line)",
        tint: "var(--color-tint)",
        surface: "var(--color-surface)",
        "on-primary": "var(--color-on-primary)",
      },
      fontFamily: {
        serif: "var(--font-heading)",
      },
    },
  },
  plugins: [],
};
