/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Brand palette — premium minimal medical
        ink: {
          950: "#070D17",
          900: "#0B1F3A", // Deep navy (primary brand)
          800: "#13294B",
          700: "#1F3A63",
          600: "#2E4F7E",
        },
        clinic: {
          50: "#F4F7FB",
          100: "#E5ECF4",
          200: "#CBD8E8",
          300: "#A7BDD5",
          400: "#7BA7D9", // Muted medical blue
          500: "#4F86C0",
          600: "#3567A1",
          700: "#274F7E",
        },
        bone: {
          50: "#FCFCFB", // Off-white background
          100: "#F7F6F2",
          200: "#EFEDE6",
          300: "#E2DFD6",
        },
        silver: {
          50: "#F6F7F8",
          100: "#ECEEF1",
          200: "#D9DDE2",
          300: "#B8BFC7",
          400: "#8B939D",
          500: "#646B74",
        },
        signal: {
          mint: "#9FCBB7",
          amber: "#D8B66B",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "IBM Plex Sans Thai",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        display: ["Inter", "IBM Plex Sans Thai", "sans-serif"],
        thai: ["IBM Plex Sans Thai", "Inter", "sans-serif"],
      },
      letterSpacing: {
        tightish: "-0.015em",
        widerish: "0.06em",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(11, 31, 58, 0.04), 0 6px 24px rgba(11, 31, 58, 0.06)",
        ring: "0 0 0 1px rgba(11, 31, 58, 0.08)",
      },
      maxWidth: {
        prose2: "68ch",
      },
    },
  },
  plugins: [],
};
