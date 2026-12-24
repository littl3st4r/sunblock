"use client";

import * as React from "react";
import { useTheme } from "next-themes";

type ThemeChoice = "system" | "light" | "dark";

const NEXT_THEME: Record<ThemeChoice, ThemeChoice> = {
  system: "light",
  light: "dark",
  dark: "system",
};

const LABEL: Record<ThemeChoice, string> = {
  system: "automatic",
  light: "light",
  dark: "dark",
};

export function ModeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const current: ThemeChoice = mounted
    ? theme === "light" || theme === "dark"
      ? theme
      : "system"
    : "system";

  const cycle = () => {
    setTheme(NEXT_THEME[current]);
  };

  const iconClass = (name: ThemeChoice) =>
    `absolute inset-0 m-auto h-5 w-5 transition duration-300 ${
      current === name
        ? "rotate-0 scale-100 opacity-100"
        : "pointer-events-none -rotate-90 scale-50 opacity-0"
    }`;

  return (
    <button
      type="button"
      onClick={cycle}
      title={`Theme: ${LABEL[current]}`}
      aria-label={`Theme: ${LABEL[current]}. Click to change theme.`}
      className="relative grid h-11 w-11 shrink-0 place-items-center transition-colors hover:bg-foreground/10"
    >
      <svg
        className={iconClass("system")}
        viewBox="0 0 24 24"
        width="17"
        height="17"
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" />
      </svg>
      <svg
        className={iconClass("light")}
        viewBox="0 0 24 24"
        width="17"
        height="17"
        aria-hidden="true"
      >
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" />
        </g>
      </svg>
      <svg
        className={iconClass("dark")}
        viewBox="0 0 24 24"
        width="17"
        height="17"
        aria-hidden="true"
      >
        <path
          d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
