/** @type {import('tailwindcss').Config} */
export default {
  // 👇 C'EST ICI QUE TAILWIND ÉTAIT AVEUGLE 👇
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}", // Cherche dans tout le dossier SRC
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}", // Cherche spécifiquement dans APP
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}", // Cherche dans COMPONENTS
  ],
  // 👆 FIN DE LA ZONE CRITIQUE 👆

  theme: {
    extend: {
      colors: {
        "sauce-bg": "#e6e6e4be", // Beige
        "sauce-accent": "#636465ff", // Bleu
        "sauce-text": "#1e293b", // Gris texte
      },
      fontFamily: {
        sans: ["var(--font-jakarta)"],
      },
    },
  },
  plugins: [],
};
