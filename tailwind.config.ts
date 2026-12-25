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
        espresso: {
          DEFAULT: "#161210",
          deep: "#120E0C",
          surface: "#211B18",
          elevated: "#2A221E",
        },
        cream: {
          DEFAULT: "#F4EFEA",
          soft: "#E5DDD5",
        },
        taupe: {
          DEFAULT: "#A6998E",
          muted: "#7D7167",
        },
        caramel: {
          DEFAULT: "#D49B6A",
          hover: "#B87D4B",
          glow: "rgba(212, 155, 106, 0.16)",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      borderColor: {
        subtle: "rgba(244, 239, 234, 0.10)",
        "subtle-strong": "rgba(244, 239, 234, 0.18)",
      },
      boxShadow: {
        editorial: "0 24px 60px -15px rgba(0, 0, 0, 0.65)",
        "caramel-glow": "0 0 40px -10px rgba(212, 155, 106, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
