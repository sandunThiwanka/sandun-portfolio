/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Strictly 3 base colors; tints use opacity modifiers only.
        accent: "rgb(var(--color-accent-rgb) / <alpha-value>)",
        bg: "rgb(var(--color-bg-rgb) / <alpha-value>)",
        text: "rgb(var(--color-text-rgb) / <alpha-value>)",
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', "sans-serif"],
        body: ['"Inter"', "sans-serif"],
      },
      borderRadius: {
        section: "32px",
        "section-lg": "48px",
        card: "24px",
      },
      boxShadow: {
        "accent-glow": "0 20px 50px rgba(9, 108, 237, 0.16)",
        "accent-glow-strong": "0 24px 64px rgba(9, 108, 237, 0.28)",
      },
    },
  },
  plugins: [],
};
