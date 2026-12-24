import React from "react";
import CopyEmail from "../component/copy-email";
import PixelArt from "../ui/pixel-art";
import Terrain from "../ui/terrain";
import { STAR } from "@/lib/sprites";
import { CONTACT, SITE } from "@/lib/content";

const ContactSection = () => {
  return (
    <section className="contact" id="contact">
      <Terrain className="terrain-ceiling text-background" />
      <div className="wrap relative grid items-center gap-12 md:grid-cols-[1fr_auto]">
        <div className="min-w-0">
          <h2 className="display max-w-[15ch] text-[clamp(3rem,7vw,6rem)]">
            {CONTACT.title}
          </h2>
          <p className="mt-5 max-w-[44ch] text-base leading-relaxed sm:text-lg">
            {CONTACT.text}
          </p>
          <p className="mt-7 text-xl font-medium sm:text-2xl">
            {SITE.email}
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a className="btn btn-star btn-lg" href={`mailto:${SITE.email}`}>
              Send me an email
            </a>
            <CopyEmail />
          </div>
        </div>
        <PixelArt rows={STAR} className="w-40 md:w-64 lg:w-80" />
      </div>
    </section>
  );
};

export default ContactSection;
