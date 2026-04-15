// Tailwind v4 is handled by @tailwindcss/vite plugin, not PostCSS.
// autoprefixer still runs via PostCSS for vendor prefix compatibility.
export default {
  plugins: {
    autoprefixer: {},
  },
}
