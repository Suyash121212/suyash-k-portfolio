import { Reveal } from "@/components/ui/reveal";
import { ABOUT } from "@/lib/portfolio-content";
import { SectionLabel } from "./section-label";

const graduation = ABOUT.education[0];

export function AboutSection() {
  if (!graduation) return null;
  return (
    <section
      aria-labelledby="about-heading"
      className="mx-auto w-full max-w-[1440px] px-4 py-24 sm:px-6 lg:px-10 lg:py-36"
    >
      <Reveal>
        <SectionLabel className="text-ea-muted">About me</SectionLabel>
        <h2
          id="about-heading"
          className="mt-4 font-ea-display text-[clamp(1.8rem,4vw,3.5rem)] leading-[0.88] font-black tracking-[-0.05em] uppercase"
        >
          {ABOUT.heading[0]}{" "}
          <span className="text-ea-accent">{ABOUT.heading[1]}</span>
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-16 lg:mt-20 lg:grid-cols-2 lg:gap-24 items-start">

        {/* ── Left: bio ── */}
        <Reveal className="space-y-4 text-base leading-relaxed text-ea-muted sm:text-lg">
          {ABOUT.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>

        {/* ── Right: graduation ── */}
        <Reveal delay={0.12}>
          <p className="font-ea-mono text-xs tracking-[0.12em] text-ea-muted uppercase mb-6 font-bold">
            Education
          </p>

          <div className="border-l-2 border-ea-accent pl-8 space-y-4">
            <p className="font-ea-mono text-xs tracking-[0.1em] text-ea-muted uppercase">
              {graduation.year}
            </p>
            <h3 className="font-ea-display text-2xl font-black tracking-[-0.03em] leading-tight sm:text-3xl text-ea-ink">
              {graduation.institution}
            </h3>
            <p className="text-ea-accent font-medium">{graduation.degree}</p>
            <p className="text-ea-muted text-sm">{graduation.field}</p>
            <p className="font-ea-mono text-sm text-ea-ink">
              <span className="text-ea-muted">Grade — </span>{graduation.grade}
            </p>
            {graduation.highlights.length > 0 && (
              <ul className="pt-2 space-y-2">
                {graduation.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-ea-muted">
                    <span className="mt-1 text-ea-accent shrink-0">▸</span>
                    {h}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
