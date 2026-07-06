/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FDF6F0",
        lilac: {
          DEFAULT: "#E8D5F2",
          light: "#F3E7F9",
          dark: "#C9A8DE",
        },
        rose: {
          DEFAULT: "#FFD4E5",
          light: "#FFE8F0",
          dark: "#FFB0CC",
        },
        butter: {
          DEFAULT: "#FFF4C4",
          light: "#FFFAE0",
          dark: "#FFE985",
        },
        plum: {
          DEFAULT: "#6B4C93",
          light: "#8B6BB5",
          dark: "#2D2438",
        },
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["'Plus Jakarta Sans'", "sans-serif"],
        mono: ["'Space Mono'", "monospace"],
      },
      backgroundImage: {
        "warm-gradient": "linear-gradient(135deg, #FFD4E5 0%, #E8D5F2 50%, #FFF4C4 100%)",
        "glass-shine": "linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.1) 100%)",
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(107, 76, 147, 0.15)",
        "glass-hover": "0 16px 48px 0 rgba(107, 76, 147, 0.25)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};
