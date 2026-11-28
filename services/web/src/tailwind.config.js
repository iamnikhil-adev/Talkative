// "Midnight Aurora" theme: blue-ink neutrals with a teal → violet accent.
module.exports = {
  darkMode: "class",
  content: ["templates/*.html", "static/js/*.js"],
  theme: {
    fontFamily: {
      sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
    },
    extend: {
      colors: {
        // neutrals (dark surfaces at the high end, light surfaces at the low end)
        ink: {
          50: "#F7F8FB",
          100: "#EEF1F7",
          200: "#DDE2EE",
          300: "#B8C0D4",
          400: "#8792AE",
          500: "#5B6684",
          600: "#3B4560",
          700: "#232C44",
          800: "#1A2136",
          850: "#151B2E",
          900: "#121829",
          950: "#0B0F1A",
        },
        // accent
        aurora: {
          teal: "#2DD4BF",
          "teal-light": "#5EEAD4",
          "teal-deep": "#0F766E",
          sky: "#38BDF8",
          violet: "#8B5CF6",
          "violet-light": "#A78BFA",
          "violet-deep": "#6D28D9",
        },
      },
      borderRadius: {
        xl: "12px",
        "2xl": "16px",
      },
      boxShadow: {
        card: "0 1px 2px rgb(11 15 26 / 0.06), 0 4px 16px rgb(11 15 26 / 0.06)",
        "card-dark": "0 1px 2px rgb(0 0 0 / 0.4), 0 8px 24px rgb(0 0 0 / 0.25)",
      },
    },
  },
  plugins: [],
};
