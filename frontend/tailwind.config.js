/** @type {import('tailwindcss').Config} */
module.exports = {
  // NativeWind v4 requires the nativewind/preset
  presets: [require("nativewind/preset")],

  // Scan all component files for class names
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
  ],

  // Dark mode driven by class strategy (controlled via Zustand store)
  darkMode: "class",

  theme: {
    extend: {
      // Custom color palette — premium weather app aesthetic
      colors: {
        primary: {
          50: "#EEF2FF",
          100: "#E0E7FF",
          200: "#C7D2FE",
          300: "#A5B4FC",
          400: "#818CF8",
          500: "#6366F1",   // Main brand color — Indigo
          600: "#4F46E5",
          700: "#4338CA",
          800: "#3730A3",
          900: "#312E81",
          950: "#1E1B4B",
        },
        accent: {
          50: "#FFF7ED",
          100: "#FFEDD5",
          200: "#FED7AA",
          300: "#FDBA74",
          400: "#FB923C",
          500: "#F97316",   // Orange accent
          600: "#EA580C",
          700: "#C2410C",
          800: "#9A3412",
          900: "#7C2D12",
        },
        surface: {
          light: "#F8FAFC",
          DEFAULT: "#F1F5F9",
          dark: "#0F172A",
          card: "#FFFFFF",
          "card-dark": "#1E293B",
        },
        weather: {
          sunny: "#F59E0B",
          cloudy: "#94A3B8",
          rainy: "#3B82F6",
          stormy: "#6366F1",
          snowy: "#E2E8F0",
          foggy: "#CBD5E1",
          night: "#1E1B4B",
        },
      },

      // Typography — using system fonts + Inter
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },

      // Spacing scale for consistent layout
      spacing: {
        18: "4.5rem",
        88: "22rem",
      },

      // Border radius for cards and buttons
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },

      // Box shadow (mapped to RN elevation via NativeWind)
      boxShadow: {
        "soft": "0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)",
        "glow": "0 0 15px rgba(99, 102, 241, 0.4)",
      },
    },
  },

  plugins: [],
};
