import type { Config } from "tailwindcss";

// Charte Linaz Living, version claire : fond ivoire lumineux, verre blanc dépoli, bordeaux et sable.
// Les noms historiques sont gardés : « creme » est la couleur du texte, « sable » la couleur d'accent.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        fond: { DEFAULT: "#F5EFE4", 2: "#FBF8F2", tuile: "#FFFFFF" },
        creme: "#2B1418",
        encre: "#2B1418",
        gris: "rgb(43 20 24 / 0.62)",
        pale: "rgb(43 20 24 / 0.45)",
        sable: { DEFAULT: "#7A1D33", 50: "#FBF3E2", 300: "#5E1325", 600: "#C9A46A" },
        dore: { DEFAULT: "#C9A46A", clair: "#EAD7B0" },
        profond: "#FFF8EC",
        bordeaux: { DEFAULT: "#7A1D33", 50: "#F7EEF0", 100: "#EEDCE0", 700: "#5E1325", 900: "#3B010B" },
        ligne: "rgb(122 29 51 / 0.12)",
        ok: "#2F7A4D",
        attention: "#A86A12",
        derive: "#B42318",
      },
      fontFamily: {
        titre: ['"Cormorant Garamond"', '"Times New Roman"', "serif"],
        corps: ["Montserrat", "system-ui", "-apple-system", '"Segoe UI"', "sans-serif"],
      },
      borderRadius: { m: "14px", l: "20px", xl2: "28px" },
    },
  },
  plugins: [],
};
export default config;
