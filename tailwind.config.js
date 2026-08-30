/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0A0A0B",
        ink2: "#1A1A1E",
        paper: "#FFFBF5",
        paper2: "#FFF1E6",
        line: "rgba(10,10,11,0.08)",
        accent: "#FF3B30",
        orange: "#FF6A00",
        amber: "#FF8A00",
      },
      fontFamily: {
        sans: ["Space Grotesk", "system-ui", "sans-serif"],
        serif: ["Instrument Serif", "serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      borderRadius: {
        card: "24px",
        shell: "32px",
      },
      boxShadow: {
        soft: "0 8px 32px rgba(10,10,11,0.06), 0 1px 3px rgba(10,10,11,0.04)",
        softHover: "0 16px 48px rgba(10,10,11,0.10), 0 4px 12px rgba(10,10,11,0.06)",
      },
    },
  },
  plugins: [],
}
