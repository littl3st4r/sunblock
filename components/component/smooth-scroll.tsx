"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { setLenis } from "@/lib/smooth-scroll";

const SmoothScroll = () => {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.09,
      wheelMultiplier: 1,
      smoothWheel: true,
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
    });
    setLenis(lenis);

    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const anchor = (event.target as Element | null)?.closest?.("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || !href.includes("#")) return;

      const url = new URL(anchor.href, window.location.href);
      if (
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname
      ) {
        return;
      }

      const id = decodeURIComponent(url.hash.slice(1));
      if (!id) {
        event.preventDefault();
        lenis.scrollTo(0, { duration: 1.15 });
        history.replaceState(null, "", window.location.pathname);
        return;
      }

      const target = document.getElementById(id);
      if (!target) return;

      event.preventDefault();
      // Move keyboard focus too, as a native anchor jump would.
      if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
      target.focus({ preventScroll: true });
      lenis.scrollTo(target, {
        duration: 1.15,
      });
      history.replaceState(null, "", `#${id}`);
    };

    document.addEventListener("click", onClick, { capture: true });

    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      setLenis(null);
      lenis.destroy();
    };
  }, []);

  return null;
};

export default SmoothScroll;
