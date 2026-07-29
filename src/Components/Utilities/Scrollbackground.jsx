// tailwind.config.js
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      keyframes: {
        // ── Entrance animations (fire once, stop) ──
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeInUp: {
          "0%":   { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeInDown: {
          "0%":   { opacity: "0", transform: "translateY(-16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeInLeft: {
          "0%":   { opacity: "0", transform: "translateX(-16px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        fadeInRight: {
          "0%":   { opacity: "0", transform: "translateX(16px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        fadeInScale: {
          "0%":   { opacity: "0", transform: "scale(0.96)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },

        // ── Loading states (infinite but shown briefly) ──
        shimmer: {
          "0%":   { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        skeleton: {
          "0%, 100%": { opacity: "0.4" },
          "50%":       { opacity: "0.85" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%":       { opacity: "0" },
        },

        // Removed: floatY, gradientShift, accentGlow, borderFade, softPulse
        // These ran forever on every element they were applied to,
        // causing continuous repaints across the whole page.
      },

      animation: {
        // Entrance — fire once
        fadeIn:      "fadeIn 0.4s ease-out both",
        fadeInUp:    "fadeInUp 0.45s cubic-bezier(0.22,1,0.36,1) both",
        fadeInDown:  "fadeInDown 0.45s cubic-bezier(0.22,1,0.36,1) both",
        fadeInLeft:  "fadeInLeft 0.45s cubic-bezier(0.22,1,0.36,1) both",
        fadeInRight: "fadeInRight 0.45s cubic-bezier(0.22,1,0.36,1) both",
        fadeInScale: "fadeInScale 0.4s cubic-bezier(0.22,1,0.36,1) both",

        // Loading states
        shimmer:  "shimmer 2.2s linear infinite",
        skeleton: "skeleton 1.5s ease-in-out infinite",
        blink:    "blink 1s step-end infinite",
      },

      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
        snappy: "cubic-bezier(0.4, 0, 0.2, 1)",
      },

      transitionDuration: {
        150: "150ms",
        200: "200ms",
        300: "300ms",
        400: "400ms",
        500: "500ms",
        700: "700ms",
      },

      animationDelay: {
        75:  "75ms",
        100: "100ms",
        150: "150ms",
        200: "200ms",
        300: "300ms",
        400: "400ms",
        500: "500ms",
        700: "700ms",
      },
    },
  },
  plugins: [
    function ({ matchUtilities, theme }) {
      matchUtilities(
        { "animate-delay": (value) => ({ animationDelay: value }) },
        { values: theme("animationDelay") }
      );
      matchUtilities(
        { "animate-duration": (value) => ({ animationDuration: value }) },
        { values: theme("transitionDuration") }
      );
    },
  ],
};