/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  // Preflight OFF — the original reset lives in index.css; we keep the design intact.
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        teal: { DEFAULT: "#2F8F8B", d: "#1f6b68", l: "#d9ecec" },
        amber: { DEFAULT: "#F2B233", d: "#c48a15", l: "#fceec9" },
        terra: { DEFAULT: "#C7473A", d: "#9c3328" },
        charcoal: "#3E3E3E",
        ink: { DEFAULT: "#1a1a1a", m: "#4d4d4d", l: "#8e8a83" },
        paper: { DEFAULT: "#F6F7F4", 2: "#ECEEE8" },
        cream: "#FBFCF8",
        rule: "rgba(31,26,20,0.12)",
      },
      fontFamily: {
        fd: ["Merriweather", "Georgia", "serif"],
        fb: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        fm: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      transitionTimingFunction: {
        brand: "cubic-bezier(0.22, 1, 0.36, 1)",
        soft: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      },
      // The original design uses max-width breakpoints (mobile-last). These map them.
      screens: {
        mlg: { max: "1100px" },
        msm: { max: "720px" },
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(28px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        bubbleIn: {
          from: { opacity: "0", transform: "translateY(10px) scale(0.95)" },
          to: { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        dotPulse: {
          "0%": { boxShadow: "0 0 0 0 rgba(45,214,107,0.6)" },
          "70%": { boxShadow: "0 0 0 8px rgba(45,214,107,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(45,214,107,0)" },
        },
        waPulse: {
          "0%": { transform: "scale(0.95)", opacity: "0.8" },
          "100%": { transform: "scale(1.55)", opacity: "0" },
        },
      },
      animation: {
        "fade-1": "fadeUp 0.95s 0.3s cubic-bezier(0.22,1,0.36,1) forwards",
        "fade-2": "fadeUp 0.95s 0.55s cubic-bezier(0.22,1,0.36,1) forwards",
        "fade-3": "fadeUp 0.95s 0.7s cubic-bezier(0.22,1,0.36,1) forwards",
        "fade-4": "fadeUp 0.95s 0.85s cubic-bezier(0.22,1,0.36,1) forwards",
        "fade-5": "fadeUp 0.95s 1s cubic-bezier(0.22,1,0.36,1) forwards",
        "bubble-in": "bubbleIn 0.5s cubic-bezier(0.22,1,0.36,1) both",
        "dot-pulse": "dotPulse 2s infinite",
        "wa-pulse": "waPulse 2.2s ease-out infinite",
      },
    },
  },
  plugins: [],
};
