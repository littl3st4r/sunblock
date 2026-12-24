import React from "react";
import clsx from "clsx";

const ROWS = 8;

// One number per column, in blocks. Columns 32 to 44 stay flat at 3:
// that is where the character stands in the hero.
const GROUND = [
  2, 2, 3, 3, 3, 4, 4, 3, 3, 2, 2, 2, 1, 1, 2, 2, 2, 3, 3, 2, 2, 1, 1, 1, 1, 2,
  2, 2, 1, 1, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 5, 5, 4, 4, 3,
  3, 2, 2, 3, 3, 4, 4, 4, 3, 3, 2, 2,
];
const HILLS = [
  4, 4, 5, 5, 6, 6, 6, 5, 5, 5, 4, 4, 3, 3, 3, 4, 4, 5, 5, 5, 4, 4, 3, 3, 3, 3,
  4, 4, 4, 3, 3, 3, 4, 4, 5, 5, 5, 6, 6, 5, 5, 4, 4, 5, 5, 6, 6, 7, 7, 7, 6, 6,
  5, 5, 4, 4, 5, 5, 6, 6, 5, 5, 4, 4,
];

const toPath = (heights: number[]) =>
  `M0 ${ROWS}${heights.map((h) => `V${ROWS - h}h1`).join("")}V${ROWS}z`;

const PATHS = { ground: toPath(GROUND), hills: toPath(HILLS) };

/** Blocky skyline. Block size comes from the --block custom property. */
const Terrain = ({
  layer = "ground",
  className,
}: {
  layer?: keyof typeof PATHS;
  className?: string;
}) => (
  <svg
    viewBox={`0 0 ${GROUND.length} ${ROWS}`}
    shapeRendering="crispEdges"
    aria-hidden="true"
    className={clsx("terrain", className)}
  >
    <path d={PATHS[layer]} fill="currentColor" />
  </svg>
);

export default Terrain;
