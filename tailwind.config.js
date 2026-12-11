/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "var(--ink)",
        accent: "var(--accent)",
        muted: "var(--muted)",
        paper: "var(--paper)",
      },
      fontFamily: {
        sans: ["var(--font-body)"],
        display: ["var(--font-display)"],
      },
      transitionTimingFunction: {
        exhibition: "var(--ease)",
      },
    },
  },
  plugins: [],
};
