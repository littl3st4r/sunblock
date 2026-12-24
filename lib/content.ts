import { CHAT, NOTE, STAR, TOMATO, WINDOW } from "./sprites";

/*
 * Everything the site says lives in this file.
 * Steve Mason, his projects and his addresses are made up: replace them.
 */

export type Project = {
  title: string;
  description: string;
  tags: string;
  /** Rows of pixels from lib/sprites.ts */
  sprite: readonly string[];
  /** Optional link: the title becomes clickable when it is set. */
  href?: string;
};

export type Tool = {
  name: string;
  use: string;
  /** Path of a logo in /public. Without it the slot shows a pixel block. */
  icon?: string;
  /** Turns a black logo white at night. */
  invert?: boolean;
};

// On Vercel this is the production domain of the project, also a custom one.
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE = {
  // Server only. Hosting elsewhere? Replace the example address.
  url: vercelDomain ? `https://${vercelDomain}` : "https://example.com",
  name: "Steve Mason",
  role: "Frontend Developer",
  country: "PT",
  title: "Steve Mason, Frontend Developer in Lisbon",
  description:
    "Portfolio of Steve Mason, a frontend developer in Lisbon. He builds websites and web apps block by block with Next.js, React and Tailwind CSS.",
  email: "steve@example.com",
  github: "https://github.com/your-username",
};

export const HERO = {
  title: "I build websites one block at a time",
  text: "Hi, I'm Steve Mason, a frontend developer in Lisbon. I turn designs into responsive websites and web apps with Next.js, React and Tailwind CSS. I'm available for new projects.",
};

export const ABOUT = {
  title: "I plan first, then I start placing blocks",
  paragraphs: [
    "I'm a frontend developer with a soft spot for design. I sketch in Figma, build with React and Next.js, and connect it all to Supabase for data and login.",
    "Away from client work I run a small Minecraft server with friends. It taught me more about patience, backups and clear rules than any course.",
    "I care about load speed, accessibility and layouts that hold up on every screen size.",
  ],
  toolsTitle: "What I carry with me",
};

export const TOOLS: Tool[] = [
  {
    name: "Next.js",
    icon: "/tech/nextdotjs.svg",
    invert: true,
    use: "The base of my sites and web apps: pages, routing and SEO. This portfolio runs on it.",
  },
  {
    name: "React",
    icon: "/tech/react.svg",
    use: "Every interface I build is made of React components.",
  },
  {
    name: "TypeScript",
    icon: "/tech/typescript.svg",
    use: "It catches my mistakes before you see them.",
  },
  {
    name: "Tailwind CSS",
    icon: "/tech/tailwindcss.svg",
    use: "How I turn a Figma design into a layout that works on every screen.",
  },
  {
    name: "Supabase",
    icon: "/tech/supabase.svg",
    use: "Data and login, on top of Postgres.",
  },
  {
    name: "Node.js",
    icon: "/tech/nodedotjs.svg",
    use: "For the parts of a project that run on the server.",
  },
  {
    name: "Minecraft plugins",
    use: "Small Java plugins for my own server, mostly to stop creepers from ruining the garden.",
  },
];

export const PROJECTS = {
  liveTitle: "Live right now",
  /** The first one gets the wide panel with the landscape. */
  live: [
    {
      title: "Northstar",
      description:
        "A Minecraft survival server for a small group of friends. I built the spawn, wrote the plugins and look after the backups.",
      tags: "Minecraft, Java, Plugins",
      sprite: STAR,
      href: "https://example.com",
    },
    {
      title: "Tiny Windows",
      description:
        "A desktop in the browser, with windows you can drag, resize and stack. Made to learn pointer events properly.",
      tags: "Next.js, Tailwind, Open source",
      sprite: WINDOW,
      href: "https://example.com",
    },
  ] satisfies [Project, Project] as [Project, Project],
  nextTitle: "Still on the workbench",
  next: [
    {
      title: "Tomatillo",
      status: "In progress",
      description:
        "A focus timer that counts tomatoes instead of minutes. Start one, work until it is ripe, take a break.",
      tags: "Next.js, TypeScript",
      sprite: TOMATO,
    },
    {
      title: "Margin",
      status: "Prototype",
      description:
        "Notes that sit next to what you are reading and stay in sync between phone and laptop.",
      tags: "React, Supabase",
      sprite: NOTE,
    },
    {
      title: "Parrot",
      status: "Coming soon",
      description:
        "A chatbot that runs on your own computer and never sends a word to the cloud.",
      tags: "Local models, Node.js",
      sprite: CHAT,
    },
  ] as (Project & { status: string })[],
};

export const SERVICES = {
  title: "What I can do for you",
  text: "From the first sketch to the final deploy, and after it.",
  items: [
    {
      title: "Fast websites",
      description:
        "Pages that load quickly and are built so search engines can read them.",
    },
    {
      title: "Mobile-first design",
      description:
        "Layouts drawn for the phone first, then stretched up to the big screen.",
    },
    {
      title: "Web apps",
      description:
        "Dashboards, bookings and tools with accounts, data and clear forms.",
    },
    {
      title: "Accessibility fixes",
      description:
        "I check your site with a keyboard and a screen reader, then repair what breaks.",
    },
    {
      title: "Minecraft servers",
      description:
        "Setup, plugins and a spawn your players will want to come back to.",
    },
    {
      title: "Support after launch",
      description: "Fixes, updates and small new features when you need them.",
    },
  ],
};

export const CONTACT = {
  title: "Have something to build? Let's talk",
  text: "A website, a web app or a Minecraft server: tell me what you need and when you need it.",
};
