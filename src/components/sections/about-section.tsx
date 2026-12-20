import { Reveal } from "@/components/ui/reveal";
import { ABOUT } from "@/lib/portfolio-content";

import { SectionLabel } from "./section-label";

export function AboutSection() {
  return (
    <section
      aria-labelledby="about-heading"
      className="mx-auto w-full max-w-[1440px] px-4 py-24 sm:px-6 lg:px-10 lg:py-36"
    >
      <Reveal>
        <SectionLabel className="text-ea-muted">About me</SectionLabel>
        <h2
          id="about-heading"
          className="mt-6 font-ea-display text-[clamp(3rem,9vw,8rem)] leading-[0.86] font-black tracking-[-0.05em] uppercase"
        >
          {ABOUT.heading[0]} <span className="text-ea-accent">{ABOUT.heading[1]}</span>
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
        <Reveal className="space-y-6 text-lg leading-relaxed text-ea-muted sm:text-xl">
          {ABOUT.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>

        <Reveal delay={0.1} className="rounded-3xl bg-ea-paper p-6 sm:p-10">
          <p className="font-ea-mono text-xs tracking-[0.08em] text-ea-muted uppercase">
            What I do
          </p>
          <ul className="mt-4 divide-y divide-ea-ink/15">
            {ABOUT.focus.map((item) => (
              <li key={item.title} className="py-5 first:pt-0">
                <h3 className="text-xl font-medium sm:text-2xl">{item.title}</h3>
                <p className="mt-1 text-ea-muted">{item.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 font-ea-mono text-xs tracking-[0.08em] text-ea-muted uppercase">
            Toolbox
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {ABOUT.tools.map((tool) => (
              <li
                key={tool}
                className="rounded-full border border-ea-ink/20 px-4 py-1.5 font-ea-mono text-xs tracking-[0.04em] uppercase"
              >
                {tool}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
