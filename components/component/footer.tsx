"use client";

import React from "react";
import { scrollToTop } from "@/lib/smooth-scroll";
import { SITE } from "@/lib/content";

// The Sunblock license asks you to keep this credit visible.
const SUNBLOCK_URL = "https://github.com/littl3st4r/sunblock";

const Footer = () => {
  return (
    <footer className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-6 text-sm text-soft">
      <p>© {new Date().getFullYear()} {SITE.name}</p>
      <nav aria-label="Footer" className="flex flex-wrap gap-x-6">
        <a
          href={SITE.github}
          target="_blank"
          rel="me noopener noreferrer"
          className="text-link"
        >
          GitHub
        </a>
        <a
          href={SUNBLOCK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link"
        >
          Sunblock by littl3star
        </a>
        <button type="button" onClick={scrollToTop} className="text-link">
          Back to top
        </button>
      </nav>
    </footer>
  );
};

export default Footer;
