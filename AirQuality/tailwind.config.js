/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Status
        bad: {
          DEFAULT: "#B3001B",
          light: "#FDE8EB",
        },
        moderate: {
          DEFAULT: "#FFCC00",
          light: "#FFF6D1",
          dark: "#B38F00",
        },
        good: {
          DEFAULT: "#00A37A",
          light: "#DDF5EE",
        },
        offline: "#8A8A8A",

        // Neutrals
        muted: {
          DEFAULT: "#F5F5F5", // backgrounds
          text: "#595959",    // secondary text
          line: "#E0E0E0",    // borders, dividers
        },

        // UI
        accent: "#8B77EC",
        info: "#1A56DB",
        ink: "#000000",
        surface: "#FFFFFF",
      },
    },
  },
  plugins: [],
}