/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#171a20", soft: "#2b3038", line: "#e2dbcd" },
        paper: { DEFAULT: "#fbf9f5", alt: "#f2ede4" },
        gold: { DEFAULT: "#a67c2e", soft: "#f0e6d2" }
      },
      fontFamily: {
        sans: ["IBM Plex Sans Arabic", "Segoe UI", "system-ui", "sans-serif"],
        display: ["Amiri", "Times New Roman", "serif"]
      }
    }
  },
  plugins: []
};
