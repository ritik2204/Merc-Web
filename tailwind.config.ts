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
        primary: {
          cyan: "#00e1ff",
          green: "#39FF14",
          pink: "#FF007F",
          purple: "#9B99FE",
          dark: "#0a0a14",
          "dark-card": "#0f0f1e",
        },
      },
      backgroundColor: {
        glass: "rgba(255, 255, 255, 0.05)",
        "glass-dark": "rgba(15, 15, 30, 0.7)",
      },
      borderColor: {
        glass: "rgba(255, 255, 255, 0.1)",
        "glass-cyan": "rgba(0, 225, 255, 0.1)",
      },
      boxShadow: {
        glow: "0 0 20px rgba(0, 225, 255, 0.4)",
        "glow-lg": "0 0 40px rgba(0, 225, 255, 0.6)",
        "glow-pink": "0 0 20px rgba(255, 0, 127, 0.4)",
        "glow-green": "0 0 20px rgba(57, 255, 20, 0.4)",
        "glow-purple": "0 0 20px rgba(155, 153, 254, 0.4)",
        "glass-sm": "0 8px 32px rgba(0, 0, 0, 0.3)",
        "glass-md": "0 8px 64px rgba(0, 0, 0, 0.4)",
      },
      fontSize: {
        "display-lg": ["4rem", { lineHeight: "1.1" }],
        "display-md": ["3rem", { lineHeight: "1.2" }],
        "display-sm": ["2rem", { lineHeight: "1.3" }],
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 3s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite",
        "shimmer": "shimmer 2s infinite",
        "spin-slow": "spin 20s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glow: {
          "0%, 100%": {
            opacity: "1",
            textShadow: "0 0 20px rgba(0, 225, 255, 0.8)",
          },
          "50%": {
            opacity: "0.7",
            textShadow: "0 0 40px rgba(0, 225, 255, 1)",
          },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% center" },
          "100%": { backgroundPosition: "-200% center" },
        },
      },
      backdropBlur: {
        xs: "2px",
        sm: "4px",
        md: "12px",
        lg: "20px",
        xl: "40px",
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
