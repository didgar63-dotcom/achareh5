/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Vazirmatn", "ui-sans-serif", "system-ui", "Inter", "sans-serif"],
        body: ["Vazirmatn", "ui-sans-serif", "system-ui", "Inter", "sans-serif"]
      },
      colors: {
        brand: {
          50: "#f2fbff",
          100: "#e6f6ff",
          200: "#cceeff",
          300: "#99dcff",
          400: "#66c8ff",
          500: "#2fb2ff",
          600: "#1096e6",
          700: "#0b78b8",
          800: "#095f91",
          900: "#084c74"
        }
      },
      boxShadow: {
        soft: "0 10px 30px rgba(2,6,23,0.06)"
      },
    },
  },
  plugins: [],
}
