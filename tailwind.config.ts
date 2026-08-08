import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#0B1E3D", light: "#152A52", dark: "#081530" },
        amber: { 300: "#FBC24C", 400: "#F5A623", 500: "#E0931A" },
        blue: { 500: "#2F6FE4", 600: "#245ac2" },
        ink: { DEFAULT: "#16294F", muted: "#5B667A", faint: "#8A93A6" },
        surface: { DEFAULT: "#FFFFFF", soft: "#F5F7FA", line: "#E6E9EF" },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(11,30,61,0.18)",
        glow: "0 0 0 6px rgba(245,166,35,0.12)",
      },
      keyframes: {
        float: { "0%,100%": { transform: "translateY(0) rotate(0deg)" }, "50%": { transform: "translateY(-18px) rotate(2deg)" } },
        floatSlow: { "0%,100%": { transform: "translateY(0) scale(1)" }, "50%": { transform: "translateY(-26px) scale(1.05)" } },
        shine: { "0%": { transform: "translateX(-120%) skewX(-15deg)" }, "100%": { transform: "translateX(220%) skewX(-15deg)" } },
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
        blob: { "0%,100%": { transform: "translate(0,0) scale(1)" }, "33%": { transform: "translate(30px,-40px) scale(1.15)" }, "66%": { transform: "translate(-24px,24px) scale(0.9)" } },
        pulseGlow: { "0%,100%": { boxShadow: "0 0 0 0 rgba(245,166,35,0.35)" }, "50%": { boxShadow: "0 0 0 14px rgba(245,166,35,0)" } },
        gradientShift: { "0%,100%": { backgroundPosition: "0% 50%" }, "50%": { backgroundPosition: "100% 50%" } },
        bounceIn: { "0%": { transform: "scale(0.9)", opacity: "0" }, "60%": { transform: "scale(1.03)", opacity: "1" }, "100%": { transform: "scale(1)" } },
        wiggle: { "0%,100%": { transform: "rotate(-3deg)" }, "50%": { transform: "rotate(3deg)" } },
        drawLine: { "0%": { width: "0%" }, "100%": { width: "100%" } },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        floatSlow: "floatSlow 9s ease-in-out infinite",
        shine: "shine 2.4s ease-in-out infinite",
        marquee: "marquee 22s linear infinite",
        blob: "blob 12s ease-in-out infinite",
        pulseGlow: "pulseGlow 2.2s ease-out infinite",
        gradientShift: "gradientShift 6s ease infinite",
        bounceIn: "bounceIn 0.6s ease-out",
        wiggle: "wiggle 0.5s ease-in-out",
        drawLine: "drawLine 1.2s ease-out forwards",
      },
    },
  },
  plugins: [],
};
export default config;
