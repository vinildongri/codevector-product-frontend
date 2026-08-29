import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class", // <-- THIS MAKES THE TOGGLE WORK
  theme: {
    extend: {
      colors: {
        amazon: {
          bg: "#eaeded",
          "dark-bg": "#191919",
          text: "#0f1111",
          orange: {
            DEFAULT: "#e77600",
            hover: "#f3a847",
            light: "#ffe262",
            dark: "#c45500",
          },
          blue: {
            DEFAULT: "#007185",
            dark: "#5eb6c7",
          },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;