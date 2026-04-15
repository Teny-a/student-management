/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        primary: "#1677FF",
        success: "#27C24C",
        warning: "#FF9F43",
        text: {
          primary: "#606266",
          secondary: "#909399",
          dark: "#303133",
        },
        bg: {
          page: "#F5F7FA",
          card: "#FFFFFF",
        },
        border: {
          light: "#E5E7EB",
        }
      },
      boxShadow: {
        card: "0 8px 24px rgba(0, 0, 0, 0.06)",
      },
      borderRadius: {
        card: "12px",
      }
    },
  },
  plugins: [],
};
