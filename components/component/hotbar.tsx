"use client";

import React, { useState } from "react";
import PixelArt from "../ui/pixel-art";
import { TOOLS } from "@/lib/content";
import { BLOCK } from "@/lib/sprites";

const Hotbar = () => {
  const [selected, setSelected] = useState(0);
  const slot = TOOLS[selected];

  return (
    <div>
      <div role="group" aria-label="My tools" className="hotbar">
        {TOOLS.map((item, index) => (
          <button
            key={item.name}
            type="button"
            aria-label={item.name}
            aria-pressed={index === selected}
            title={item.name}
            onClick={() => setSelected(index)}
            className="hotbar-slot"
          >
            {item.icon ? (
              <img
                src={item.icon}
                alt=""
                width={32}
                height={32}
                className={item.invert ? "dark:invert" : undefined}
              />
            ) : (
              <PixelArt rows={BLOCK} />
            )}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mt-5 min-h-[7rem]">
        <p className="display text-3xl">{slot.name}</p>
        <p className="mt-1 max-w-[42ch] leading-relaxed text-soft">
          {slot.use}
        </p>
      </div>
    </div>
  );
};

export default Hotbar;
