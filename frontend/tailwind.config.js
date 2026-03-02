// /** @type {import('tailwindcss').Config} */
// export default {
//   content: [],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Couleurs basées sur le design
        // 'primary': '#1E5F74',      // Bleu foncé du panneau gauche
        'primary': '#183c52' ,
        // 'primary-dark': '#153E4F',
        'primary-dark': '#183c52',
        'accent': '#0EA5E9',        // Bleu clair (bouton)
        'accent-hover': '#0284C7',
      },
      fontFamily: {
        'display': ['Dancing Script', 'cursive'],  // Pour "ASR Annotation"
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}