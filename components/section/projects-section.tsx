import React from "react";
import PixelArt from "../ui/pixel-art";
import Terrain from "../ui/terrain";
import GithubIcon from "../ui/github-icon";
import { PROJECTS, SITE, type Project } from "@/lib/content";
import clsx from "clsx";

const ProjectTitle = ({
  title,
  href,
  className,
}: Pick<Project, "title" | "href"> & { className?: string }) => (
  <h3 className={clsx("display", className)}>
    {href ? (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-link hover:!text-current"
      >
        {title}
      </a>
    ) : (
      title
    )}
  </h3>
);

const ProjectsSection = () => {
  const [main, second] = PROJECTS.live;

  return (
    <section className="wrap pt-24 md:pt-36" id="projects">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <h2 className="display text-[clamp(2.6rem,5.4vw,4.75rem)]">
          {PROJECTS.liveTitle}
        </h2>
        <a className="btn btn-outline" href={SITE.github} target="_blank" rel="me noopener noreferrer">
            <GithubIcon size={16} />
            See my code on GitHub
          </a>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-8">
        <article>
          <div className="scene h-64 sm:h-80 lg:h-[24rem]">
            <Terrain layer="hills" className="text-hills" />
            <PixelArt
              rows={main.sprite}
              className="absolute left-1/2 top-[14%] h-[46%] -translate-x-1/2"
            />
            <Terrain className="text-foreground dark:text-panel" />
          </div>
          <ProjectTitle {...main} className="mt-3 text-4xl" />
          <p className="mt-2 max-w-[56ch] leading-relaxed text-soft">
            {main.description}
          </p>
          <p className="mt-3 text-sm">{main.tags}</p>
        </article>
        <article>
          <div className="scene grid h-64 place-items-center bg-panel text-foreground sm:h-80 lg:h-[24rem]">
            <PixelArt rows={second.sprite} className="w-[62%] max-w-[16rem]" />
          </div>
          <ProjectTitle {...second} className="mt-3 text-4xl" />
          <p className="mt-2 max-w-[56ch] leading-relaxed text-soft">
            {second.description}
          </p>
          <p className="mt-3 text-sm">{second.tags}</p>
        </article>
      </div>

      <h2 className="display mt-20 text-[clamp(2.2rem,4vw,3.25rem)] md:mt-28">
        {PROJECTS.nextTitle}
      </h2>
      <ul className="mt-6 border-t-4 border-foreground">
        {PROJECTS.next.map((project) => (
          <li
            key={project.title}
            className="grid grid-cols-[3.5rem_1fr] gap-x-5 gap-y-3 border-b py-7 md:grid-cols-[4.5rem_13rem_1fr] md:gap-x-8"
          >
            <PixelArt rows={project.sprite} className="w-full" />
            <div className="self-center md:self-start">
              <ProjectTitle {...project} className="text-3xl" />
              <p className="mt-1 text-sm">{project.status}</p>
            </div>
            <div className="col-span-2 md:col-span-1">
              <p className="max-w-[60ch] leading-relaxed text-soft">
                {project.description}
              </p>
              <p className="mt-2 text-sm">{project.tags}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ProjectsSection;
