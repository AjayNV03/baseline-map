/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dex: {
          bg: "#030712",
          surface: "#080D16",
          border: "#1E293B",
          cyan: "#F59E0B",     // Remapped primary accent to Energy Amber
          amber: "#F59E0B",
          gold: "#FBBF24",
          indigo: "#6366F1",
          tx: "#F8FAFC",
          tx2: "#94A3B8",
          tx3: "#64748B",
        },
      },
      fontFamily: {
        sans: ["system-ui", "sans-serif"],
        mono: ["monospace"],
      },
    },
  },
  plugins: [],
};
