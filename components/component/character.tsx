"use client";

import React, { useRef } from "react";
import { SITE } from "@/lib/content";

const JUMP: Keyframe[] = [
  { transform: "translateY(0)", easing: "cubic-bezier(0.2, 0.7, 0.4, 1)" },
  { transform: "translateY(-22%)", easing: "cubic-bezier(0.6, 0, 0.8, 0.3)" },
  { transform: "translateY(0)" },
];

/** The character standing on the hero terrain. It jumps when pressed. */
const Character = () => {
  const ref = useRef<HTMLImageElement>(null);

  const jump = () => {
    const image = ref.current;
    if (!image || image.getAnimations().length > 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    image.animate(JUMP, { duration: 520 });
  };

  return (
    <button
      type="button"
      onClick={jump}
      aria-label={`Make ${SITE.name} jump`}
      className="character"
    >
      {/* Already a small, trimmed WebP: next/image would add nothing here. */}
      <img
        ref={ref}
        src="/skin.webp"
        alt=""
        width={421}
        height={910}
        fetchPriority="high"
        draggable={false}
      />
    </button>
  );
};

export default Character;
