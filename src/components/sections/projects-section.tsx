import { Reveal } from "@/components/ui/reveal";
import { StaggerProjects } from "@/components/ui/stagger-projects";
import { PROJECTS } from "@/lib/portfolio-content";

import { SectionLabel } from "./section-label";

export function ProjectsSection() {
  return (
    <section
      aria-labelledby="projects-heading"
      className="mx-auto w-full max-w-[1440px] px-4 py-24 sm:px-6 lg:px-10 lg:py-36"
    >
      <Reveal>
        <SectionLabel className="text-ea-muted ">Projects</SectionLabel>
        <h2
          id="projects-heading"
          className="mt-6 font-ea-display text-[clamp(1.8rem,4vw,3.5rem)] leading-[0.86] font-black tracking-[-0.05em] uppercase"
        >
          Things I&rsquo;ve <span className="text-ea-accent">built.</span>
        </h2>
      </Reveal>

      <Reveal className="-mx-4 mt-10 sm:-mx-6 lg:-mx-10 lg:mt-14">
        <StaggerProjects projects={PROJECTS} />
      </Reveal>
    </section>
  );
}
