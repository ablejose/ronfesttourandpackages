import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.ts", "./lib/**/*.ts"],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: "#0E2622", 900: "#081816", 800: "#0E2622", 700: "#15352F", 600: "#1F4A42" },
        gold: { DEFAULT: "#C9A45C", light: "#E4CC97", dark: "#A8843D" },
        ivory: "#FBF8F1",
        sand: "#EFE6D4",
        ink: "#14201E",
        muted: "#5E6B67",
        wa: "#25D366",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: { shell: "1240px" },
      keyframes: {
        kenburns: { "0%": { transform: "scale(1.08)" }, "100%": { transform: "scale(1)" } },
        fadeup: { "0%": { opacity: "0", transform: "translateY(18px)" }, "100%": { opacity: "1", transform: "none" } },
      },
      animation: {
        kenburns: "kenburns 9s ease-out forwards",
        fadeup: "fadeup .9s cubic-bezier(.2,.7,.2,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
