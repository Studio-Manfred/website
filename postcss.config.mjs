// The design system stylesheet holds its 12 font files as text (940 KB), and the
// page cannot show anything until the stylesheet has loaded. Drop them here;
// app/layout.tsx loads the same font as separate files.
const dropInlinedFonts = {
  postcssPlugin: "drop-inlined-fonts",
  AtRule: {
    "font-face": (rule) => {
      if (rule.toString().includes("url(data:")) rule.remove();
    },
  },
};

const config = {
  plugins: ["@tailwindcss/postcss", dropInlinedFonts],
};

export default config;
