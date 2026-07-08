/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#4f46e5",
        primaryHover: "#4338ca",
        surface: "#ffffff",
        background: "#f8fafc",
        textMuted: "#64748b",
      },
    },
  },
  plugins: [],
}