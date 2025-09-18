import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: { sm: "640px", md: "768px", lg: "1024px", xl: "1280px", "2xl": "1400px" }
    },
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "#6B5CF6",
          foreground: "#ffffff"
        },
        accent: {
          cyan: "#00E5FF",
          green: "#30D158",
          amber: "#FFB020"
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))"
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))"
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))"
      },
      borderRadius: {
        lg: "0.75rem",
        md: "0.5rem",
        sm: "0.375rem"
      },
      keyframes: {
        pulseDot: {
          "0%, 100%": { transform: "scale(0.9)", opacity: "0.6" },
          "50%": { transform: "scale(1.1)", opacity: "1" }
        },
        marquee: {
          from: { transform: "translateX(0%)" },
          to: { transform: "translateX(-50%)" }
        }
      },
      animation: {
        pulseDot: "pulseDot 2s ease-in-out infinite",
        marquee: "marquee 30s linear infinite"
      },
      backgroundImage: {
        brand: "linear-gradient(90deg, #2E65F3 0%, #6B5CF6 50%, #9C45FF 100%)",
        brandDiag: "linear-gradient(135deg, #2E65F3, #6B5CF6, #9C45FF)",
        glass: "linear-gradient(to bottom right, rgba(255,255,255,0.08), rgba(255,255,255,0.02))"
      }
    }
  },
  plugins: [require("tailwindcss-animate")]
};

export default config;


