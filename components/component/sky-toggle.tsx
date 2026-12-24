"use client";

import React from "react";
import { useTheme } from "next-themes";

/** The sun and the moon in the hero: pressing them changes the theme. */
const SkyToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      title="Switch between day and night"
      aria-label="Switch between day and night"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="sky-toggle"
    >
      <span className="sky-sun" />
      <span className="sky-moon">
        <i />
        <i />
        <i />
      </span>
    </button>
  );
};

export default SkyToggle;
