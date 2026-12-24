import React from "react";
import Hotbar from "../component/hotbar";
import { ABOUT } from "@/lib/content";

const AboutSection = () => {
  return (
    <section className="wrap pt-20 md:pt-28" id="about">
      <h2 className="display max-w-[22ch] text-[clamp(2.6rem,5.4vw,4.75rem)]">
        {ABOUT.title}
      </h2>
      <div className="mt-10 grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div className="flex max-w-[62ch] flex-col gap-5 leading-relaxed text-soft md:text-lg md:leading-relaxed">
          {ABOUT.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div>
          <h3 className="mb-4 font-medium">{ABOUT.toolsTitle}</h3>
          <Hotbar />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
