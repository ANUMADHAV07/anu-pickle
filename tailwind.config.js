/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary-red": "#E11900",
        "primary-dark": "#B31200",
        "mango-yellow": "#FFD54F",
        "lemon-green": "#8BC34A",
        "spice-orange": "#FF9800",
        "pickle-green": "#4CAF50",
        "text-primary": "#111111",
        "text-secondary": "#5A5A5A",
        success: "#22C55E",
        error: "#EF4444",
        info: "#3B82F6",
      },
      fontFamily: {
        display: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      fontSize: {
        "h1-desktop": ["56px", { lineHeight: "64px", fontWeight: "600" }],
        "h1-mobile": ["36px", { lineHeight: "44px", fontWeight: "600" }],
        "h2-desktop": ["40px", { lineHeight: "48px", fontWeight: "600" }],
        "h2-mobile": ["28px", { lineHeight: "36px", fontWeight: "600" }],
        "h3-desktop": ["28px", { lineHeight: "36px", fontWeight: "500" }],
        "h3-mobile": ["22px", { lineHeight: "30px", fontWeight: "500" }],
      },
      spacing: {
        18: "18px",
        22: "22px",
        26: "26px",
        34: "34px",
        42: "42px",
        50: "50px",
        58: "58px",
        84: "84px",
      },
      borderRadius: {
        10: "10px",
        14: "14px",
        18: "18px",
      },
      maxWidth: {
        container: "1200px",
      },
    },
  },
};
