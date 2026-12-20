import { Reveal } from "@/components/ui/reveal";
import { PROJECTS } from "@/lib/portfolio-content";

import { SectionLabel } from "./section-label";

export function ProjectsSection() {
  return (
    <section
      aria-labelledby="projects-heading"
      className="mx-auto w-full max-w-[1440px] px-4 py-24 sm:px-6 lg:px-10 lg:py-36"
    >
      <Reveal>
        <SectionLabel className="text-ea-muted">Projects</SectionLabel>
        <h2
          id="projects-heading"
          className="mt-6 font-ea-display text-[clamp(3rem,9vw,8rem)] leading-[0.86] font-black tracking-[-0.05em] uppercase"
        >
          Things I&rsquo;ve <span className="text-ea-accent">built.</span>
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-6 lg:mt-20 lg:gap-8">
        {PROJECTS.map((project, index) => (
          <Reveal key={project.title}>
            <article className="grid overflow-hidden rounded-3xl bg-ea-paper md:min-h-[420px] md:grid-cols-[1fr_1.3fr]">
              <div className="flex flex-col justify-between gap-10 p-6 md:p-10">
                <div className="flex justify-between font-ea-mono text-xs tracking-[0.08em] text-ea-muted uppercase">
                  <span>{project.kind}</span>
                  <span>{project.year}</span>
                </div>
                <div>
                  <h3 className="font-ea-display text-4xl leading-none font-black tracking-[-0.04em] uppercase md:text-6xl">
                    {project.title}
                  </h3>
                  <p className="mt-4 max-w-sm text-base text-ea-muted md:text-lg">{project.text}</p>
                </div>
              </div>
              <div
                className={`relative flex min-h-56 flex-col justify-between overflow-hidden p-6 md:p-10 ${project.tone}`}
              >
                <span
                  aria-hidden
                  className="font-ea-display text-[clamp(6rem,18vw,15rem)] leading-[0.8] font-black tracking-[-0.06em] text-ea-ink/90"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <ul className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-ea-ink/25 px-4 py-1.5 font-ea-mono text-xs tracking-[0.04em] uppercase"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
