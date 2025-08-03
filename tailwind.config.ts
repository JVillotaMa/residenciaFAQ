import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Azul corporativo de la Xunta de Galicia
        'xunta-blue': '#009EE0',
        'xunta-blue-dark': '#0088cc',
        'xunta-bg': '#f0f8ff',
      },
      fontFamily: {
        // Tipografía institucional (fallback a Arial para web)
        'xunta': ['Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config; 