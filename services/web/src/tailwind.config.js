// "Canopy" theme: jet black, forest green and ocean blue light, cement silver
// text, and one coral accent used only where an action happens.
module.exports = {
  darkMode: "class",
  content: ["templates/*.html", "static/js/*.js"],
  theme: {
    fontFamily: {
      sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      display: ["Archivo", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
    },
    extend: {
      colors: {
        jet: "#050605",
        forest: {
          DEFAULT: "#1D5A3C",
          deep: "#123524",
        },
        ocean: {
          DEFAULT: "#0B4A66",
          bright: "#1384A8",
        },
        cement: {
          DEFAULT: "#A6ABA8",
          light: "#E9ECE9",
          dark: "#5E6461",
        },
        coral: "#FF7A59",
      },
      borderRadius: {
        xl: "14px",
        "2xl": "18px",
        "3xl": "22px",
      },
    },
  },
  plugins: [],
};
