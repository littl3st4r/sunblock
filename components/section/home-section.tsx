import React from "react";
import CopyEmail from "../component/copy-email";
import Terrain from "../ui/terrain";
import Character from "../component/character";
import SkyToggle from "../component/sky-toggle";
import { HERO } from "@/lib/content";

// Blocks from the centre, blocks from the bottom. The sky behind the copy stays
// empty: it is on the left from 768px up, and above the character on phones.
const STARS = [
  [4, 17], [9, 15.5], [12, 18.5], [15, 12], [14.5, 16], [17, 20], [3.5, 9.5],
  [8, 20], [12.5, 9], [19, 14.5], [20, 9.5],
];
const PHONE_STARS = [[-8, 15], [-6, 9], [-7.5, 6.5], [-3, 16], [0.5, 13.5]];

const at = ([column, row]: number[]) => ({
  left: `calc(50% + ${column} * var(--block))`,
  bottom: `calc(${row} * var(--block))`,
});

const HomeSection = () => {
  return (
    <section className="hero" id="home">
      <div aria-hidden="true" className="absolute inset-0">
        <div className="night-only">
          {STARS.map((star) => (
            <span
              key={star.join()}
              className={star[1] > 17 ? "star hidden md:block" : "star"}
              style={at(star)}
            />
          ))}
          {PHONE_STARS.map((star) => (
            <span key={star.join()} className="star md:hidden" style={at(star)} />
          ))}
        </div>
        <div className="day-only">
          <span className="cloud hidden md:block" style={at([12, 9.5])} />
          <span className="cloud hidden md:block" style={at([3, 17])} />
          <span className="cloud md:hidden" style={at([-9, 7])} />
          <span className="cloud md:hidden" style={at([5, 15.5])} />
        </div>
      </div>

      <Terrain layer="hills" className="text-hills" />
      <SkyToggle />
      <Terrain className="text-background" />
      <Character />

      <div className="wrap relative pointer-events-none">
        <div className="hero-copy">
          <h1 className="display text-[clamp(3.4rem,7.6vw,6.75rem)]">
            {HERO.title}
          </h1>
          <p className="mt-5 max-w-[30rem] text-base leading-relaxed sm:text-lg">
            {HERO.text}
          </p>
          <div className="mt-7 flex flex-wrap gap-3 [&>*]:pointer-events-auto">
            <a className="btn btn-star btn-lg" href="#projects">See my projects</a>
            <CopyEmail />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeSection;
