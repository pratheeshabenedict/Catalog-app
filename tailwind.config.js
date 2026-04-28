/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Satoshi", "sans-serif"],
      },
      colors: {
        // Base neutrals
        surface: "#FAFAF9",
        "surface-raised": "#FFFFFF",
        border: "#E5E3DF",
        "border-strong": "#C9C6C0",

        // Text
        ink: "#1A1917",
        "ink-secondary": "#6B6760",
        "ink-muted": "#A09D99",

        // Brand accent
        accent: "#1D4ED8",
        "accent-hover": "#1E40AF",
        "accent-subtle": "#EFF6FF",

        // Category accents
        cars: "#0F766E",
        "cars-subtle": "#F0FDFA",
        bikes: "#B45309",
        "bikes-subtle": "#FFFBEB",
        phones: "#7C3AED",
        "phones-subtle": "#F5F3FF",
        computers: "#0369A1",
        "computers-subtle": "#F0F9FF",
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        prose: "65ch",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        card: "0 1px 3px 0 rgb(0 0 0 / 0.06), 0 1px 2px -1px rgb(0 0 0 / 0.04)",
        "card-hover":
          "0 4px 12px 0 rgb(0 0 0 / 0.08), 0 2px 4px -1px rgb(0 0 0 / 0.04)",
        float:
          "0 10px 40px -8px rgb(0 0 0 / 0.12), 0 4px 12px -4px rgb(0 0 0 / 0.06)",
      },
      fontSize: {
        "2xs": ["0.65rem", { lineHeight: "1rem" }],
      },
    },
  },
  plugins: [],
};