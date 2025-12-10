/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      "./app/**/*.{js,ts,jsx,tsx}",
      "./components/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          primary: "#2563eb",
          primaryLight: "#dbeafe",
          softText: "#6b7280",
        },
        dropShadow: {
          glow: "0 0 25px rgba(37,99,235,0.35)",
        },
      },
    },
    plugins: [],
  };
  