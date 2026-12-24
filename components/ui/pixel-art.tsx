import React from "react";

/**
 * Draws a sprite from rows of characters:
 * "#" uses the current text colour, "+" the star accent, "o" a softer tone.
 */
const FILLS: Record<string, { fill: string; opacity?: number }> = {
  "#": { fill: "currentColor" },
  "+": { fill: "hsl(var(--star))" },
  o: { fill: "currentColor", opacity: 0.35 },
};

const PixelArt = ({
  rows,
  className,
}: {
  rows: readonly string[];
  className?: string;
}) => {
  const paths: Record<string, string> = {};
  rows.forEach((row, y) => {
    for (const match of row.matchAll(/#+|\++|o+/g)) {
      const key = match[0][0];
      const width = match[0].length;
      paths[key] = `${paths[key] ?? ""}M${match.index} ${y}h${width}v1h-${width}z`;
    }
  });

  return (
    <svg
      viewBox={`0 0 ${rows[0].length} ${rows.length}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      {Object.entries(paths).map(([key, d]) => (
        <path key={key} d={d} {...FILLS[key]} />
      ))}
    </svg>
  );
};

export default PixelArt;
