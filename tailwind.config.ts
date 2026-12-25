import type { Config } from "tailwindcss";

// The values behind these names are in app/globals.css
const token = (name: string) => `hsl(var(--${name}))`;

export default {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "var(--font-sans-extra)", "system-ui", "sans-serif"],
      },
      colors: {
        sky: { DEFAULT: token("sky"), foreground: token("sky-foreground") },
        hills: token("hills"),
        star: token("star"),
        ink: token("ink"),
        background: token("background"),
        foreground: token("foreground"),
        soft: token("soft"),
        panel: token("panel"),
        line: token("line"),
      },
    },
  },
} satisfies Config;
