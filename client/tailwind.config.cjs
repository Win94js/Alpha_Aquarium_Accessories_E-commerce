/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0c1b33",
        ocean: "#0f4c5c",
        coral: "#f25c54",
        sand: "#f6f1e9",
        algae: "#6a994e"
      }
    }
  },
  plugins: []
};
