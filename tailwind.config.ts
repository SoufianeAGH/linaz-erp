import type { Config } from "tailwindcss";

// Charte reprise de l'espace partenaires Linaz Living : bordeaux profond, sable, verre dépoli.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        fond: { DEFAULT: "#17060A", 2: "#22090F", tuile: "#2A0E14" },
        creme: "#F6EAD0",
        encre: "#F6EAD0",
        gris: "rgb(242 229 198 / 0.64)",
        pale: "rgb(242 229 198 / 0.42)",
        sable: { DEFAULT: "#F2D9A0", 50: "#FBF3E2", 300: "#E6CFA9", 600: "#C9AE78" },
        profond: "#3B010B",
        bordeaux: { DEFAULT: "#7A1D33", 50: "#F7EEF0", 100: "#EEDCE0", 700: "#5E1325", 900: "#3B010B" },
        ligne: "rgb(242 217 160 / 0.14)",
        ok: "#8FD0A6",
        attention: "#E8B86A",
        derive: "#F0897C",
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
