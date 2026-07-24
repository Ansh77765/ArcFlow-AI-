/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./hooks/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: "#09090B",
        glass: "rgba(255,255,255,0.05)",
        "glass-border": "rgba(255,255,255,0.10)",
        accent: {
          purple: "#7C3AED",
          blue: "#3B82F6",
          cyan: "#22D3EE",
          green: "#10B981",
          red: "#EF4444",
          warning: "#F59E0B",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "20px",
        "2xl": "24px",
        "3xl": "28px",
      },
      boxShadow: {
        glow: "0 0 40px rgba(124, 58, 237, 0.15)",
        "glow-blue": "0 0 40px rgba(59, 130, 246, 0.2)",
        "glow-cyan": "0 0 40px rgba(34, 211, 238, 0.15)",
        float: "0 8px 32px rgba(0, 0, 0, 0.4)",
      },
      animation: {
        shimmer: "shimmer 2s infinite linear",
        "glow-pulse": "glow-pulse 3s ease-in-out infinite",
        aurora: "aurora 20s ease infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        aurora: {
          "0%, 100%": { transform: "translate(0, 0) rotate(0deg)" },
          "33%": { transform: "translate(2%, 1%) rotate(1deg)" },
          "66%": { transform: "translate(-1%, 2%) rotate(-1deg)" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
