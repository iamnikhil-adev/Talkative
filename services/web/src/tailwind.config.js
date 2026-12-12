// "Robot neon" theme: pure black, deep forest green and ocean blue light, cool
// grey text, and one neon green accent used only where an action happens.
module.exports = {
  darkMode: "class",
  content: ["templates/*.html", "static/js/*.js"],
  theme: {
    fontFamily: {
      sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      display: ["Unbounded", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
    },
    extend: {
      colors: {
        jet: "#000000",
        forest: {
          DEFAULT: "#0F3A28",
          deep: "#0C2B1F",
        },
        ocean: {
          DEFAULT: "#0A3D62",
          bright: "#1B6FA3",
        },
        steel: {
          DEFAULT: "#8F9A94",
          light: "#E8EFEA",
        },
        neon: "#3DFF8B",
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
