/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
    "./src/app/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          900: "#050505",
          800: "#0A0A0A",
          700: "#111111",
          600: "#151515",
          500: "#1C1C1C",
          400: "#262626"
        },
        bone: {
          100: "#FAFAFA",
          200: "#E5E5E5",
          300: "#A3A3A3",
          400: "#666666",
          500: "#404040"
        },
        signal: {
          red: "#FF4D4D",
          amber: "#FFB454",
          green: "#4ADE80",
          blue: "#60A5FA"
        }
      },
      fontFamily: {
        display: ["var(--font-display)", "monospace"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"]
      },
      animation: {
        "grid-pulse": "gridPulse 8s ease-in-out infinite",
        "scan": "scan 4s linear infinite",
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "shimmer": "shimmer 2s linear infinite"
      },
      keyframes: {
        gridPulse: {
          "0%, 100%": { opacity: "0.05" },
          "50%": { opacity: "0.15" }
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" }
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" }
        }
      }
    }
  },
  plugins: []
};
