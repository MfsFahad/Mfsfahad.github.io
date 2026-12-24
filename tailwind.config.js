/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Orbitron'", "monospace"],
        body: ["'Exo 2'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        navy: { 950:"#020818", 900:"#050f24", 800:"#081530", 700:"#0d1f40", 600:"#122850" },
        cyan: { 400:"#22d3ee", 300:"#67e8f9", 500:"#06b6d4" },
        violet: { 500:"#8b5cf6", 400:"#a78bfa", 600:"#7c3aed" },
        teal: { 400:"#2dd4bf", 500:"#14b8a6" },
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "slide-up": "slideUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.8s ease-out forwards",
        "glow": "glow 2s ease-in-out infinite alternate",
        "scan": "scan 3s linear infinite",
      },
      keyframes: {
        float: { "0%,100%":{ transform:"translateY(0px)" }, "50%":{ transform:"translateY(-20px)" } },
        slideUp: { "0%":{ opacity:0, transform:"translateY(30px)" }, "100%":{ opacity:1, transform:"translateY(0)" } },
        fadeIn: { "0%":{ opacity:0 }, "100%":{ opacity:1 } },
        glow: { "0%":{ boxShadow:"0 0 5px #22d3ee, 0 0 10px #22d3ee" }, "100%":{ boxShadow:"0 0 20px #22d3ee, 0 0 40px #22d3ee, 0 0 80px #22d3ee" } },
        scan: { "0%":{ transform:"translateY(-100%)" }, "100%":{ transform:"translateY(100vh)" } },
      },
      backdropBlur: { xs:"2px" },
    },
  },
  plugins: [],
}
