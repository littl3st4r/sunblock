"use client";

import React, { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import PixelArt from "../ui/pixel-art";
import { SITE } from "@/lib/content";
import { STAR } from "@/lib/sprites";
import clsx from "clsx";
import { ModeToggle } from "./theme-toggle";

const LINKS = [
  { name: "About", id: "about" },
  { name: "Projects", id: "projects" },
  { name: "Services", id: "services" },
];

const Nav = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = [...LINKS.map((link) => link.id), "contact"]
      .map((id) => document.getElementById(id))
      .filter((section) => section !== null);

    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const current = sections.findLast(
        (section) => section.getBoundingClientRect().top <= 160
      );
      setActive(current?.id ?? "");
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-200",
        scrolled || open ? "bg-background text-foreground" : "text-sky-foreground"
      )}
    >
      <nav
        aria-label="Main navigation"
        className="wrap flex h-[4.5rem] items-center gap-2"
      >
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="mr-auto flex min-h-11 items-center gap-2.5"
        >
          <PixelArt rows={STAR} className="nav-star h-6" />
          <span className="display text-3xl">{SITE.name}</span>
        </a>

        <ul className="mr-3 hidden items-center gap-1 md:flex">
          {LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? "location" : undefined}
                className="nav-link"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <ModeToggle />
        <a className="btn btn-outline hidden md:inline-flex" href="#contact">Let&apos;s talk</a>
        <button
          ref={menuButton}
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="grid h-11 w-11 place-items-center md:hidden"
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>

      <ul
        id="mobile-menu"
        hidden={!open}
        className="wrap border-b pb-5 md:hidden"
      >
        {[...LINKS, { name: "Let's talk", id: "contact" }].map((link) => (
          <li key={link.id}>
            <a
              href={`#${link.id}`}
              onClick={() => setOpen(false)}
              className="display block py-2 text-4xl"
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
};

export default Nav;
