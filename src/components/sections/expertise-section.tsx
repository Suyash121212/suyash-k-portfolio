import { Reveal } from "@/components/ui/reveal";
import { ABOUT } from "@/lib/portfolio-content";
import { SectionLabel } from "./section-label";

// NOTE: run `npm i devicon` and add `import "devicon/devicon.min.css";`
// once in your root layout / main entry so the icon classes below work.

/** Map each category to a pastel bg + matching border so the cards feel distinct. */
const CARD_STYLE: Record<string, { bg: string; badge: string; dot: string }> = {
  Frontend:                { bg: "bg-ea-peach",  badge: "bg-ea-peach  border-ea-ink/15", dot: "bg-orange-400" },
  Backend:                 { bg: "bg-ea-sage",   badge: "bg-ea-sage   border-ea-ink/15", dot: "bg-green-500"  },
  Database:                { bg: "bg-ea-sky",    badge: "bg-ea-sky    border-ea-ink/15", dot: "bg-sky-500"    },
  "Programming Languages": { bg: "bg-ea-lilac",  badge: "bg-ea-lilac  border-ea-ink/15", dot: "bg-violet-400" },
  "Cloud & Deployment":    { bg: "bg-ea-peach",  badge: "bg-ea-peach  border-ea-ink/15", dot: "bg-orange-400" },
  Tools:                   { bg: "bg-ea-sage",   badge: "bg-ea-sage   border-ea-ink/15", dot: "bg-green-500"  },
};

const FALLBACK = { bg: "bg-ea-paper", badge: "bg-ea-paper border-ea-ink/15", dot: "bg-ea-accent" };

/* ── Marquee metadata ─────────────────────────────────────────────
   Keys are lowercase and must match the strings in
   ABOUT.techCategories[].items. Anything not listed falls back to a
   monogram chip, so nothing breaks. Add/rename keys freely.         */
type Meta = { icon?: string; color: string; tag: string };

const TECH_META: Record<string, Meta> = {
  mongodb:      { icon: "devicon-mongodb-plain",        color: "#47A248", tag: "database" },
  express:      { icon: "devicon-express-original",     color: "#aaaaaa", tag: "backend" },
  "express.js": { icon: "devicon-express-original",     color: "#aaaaaa", tag: "backend" },
  react:        { icon: "devicon-react-original",       color: "#61DAFB", tag: "frontend" },
  "react.js":   { icon: "devicon-react-original",       color: "#61DAFB", tag: "frontend" },
  "node.js":    { icon: "devicon-nodejs-plain",         color: "#5FA04E", tag: "runtime" },
  nodejs:       { icon: "devicon-nodejs-plain",         color: "#5FA04E", tag: "runtime" },
  javascript:   { icon: "devicon-javascript-plain",     color: "#F7DF1E", tag: "language" },
  typescript:   { icon: "devicon-typescript-plain",     color: "#3178C6", tag: "language" },
  tailwind:     { icon: "devicon-tailwindcss-original", color: "#06B6D4", tag: "styling" },
  "tailwind css": { icon: "devicon-tailwindcss-original", color: "#06B6D4", tag: "styling" },
  postgresql:   { icon: "devicon-postgresql-plain",     color: "#4169E1", tag: "database" },
  prisma:       { icon: "devicon-prisma-original",      color: "#5A67D8", tag: "orm" },
  redis:        { icon: "devicon-redis-plain",          color: "#DC382D", tag: "cache" },
  "socket.io":  { icon: "devicon-socketio-original",    color: "#cccccc", tag: "real-time" },
  git:          { icon: "devicon-git-plain",            color: "#F05032", tag: "tooling" },
  github:       { icon: "devicon-github-original",      color: "#cccccc", tag: "tooling" },
  docker:       { icon: "devicon-docker-plain",         color: "#2496ED", tag: "devops" },
  clerk:        { color: "#6C47FF", tag: "auth" },
  "bull.js":    { color: "#E5484D", tag: "job queue" },
  "gemini api": { color: "#8E75F0", tag: "LLM / RAG" },
};

const metaFor = (name: string): Meta =>
  TECH_META[name.toLowerCase()] ?? { color: "#c8a96a", tag: "" };

function TechChip({ name, hidden }: { name: string; hidden?: boolean }) {
  const m = metaFor(name);
  return (
    <li
      className="tm-chip"
      style={{ ["--c" as string]: m.color }}
      tabIndex={hidden ? -1 : 0}
      aria-hidden={hidden || undefined}
    >
      {m.icon ? (
        <i className={`${m.icon} tm-icon`} aria-hidden="true" />
      ) : (
        <span className="tm-icon tm-mono" aria-hidden="true">
          {name.slice(0, 2)}
        </span>
      )}
      <span className="flex flex-col leading-tight">
        <span className="font-medium text-[0.95rem] text-ea-page">{name}</span>
        {m.tag && (
          <span className="font-ea-mono text-[0.6rem] tracking-[0.08em] text-ea-page/40">
            {m.tag}
          </span>
        )}
      </span>
    </li>
  );
}

function MarqueeRow({
  items,
  reverse,
  seconds,
}: {
  items: string[];
  reverse?: boolean;
  seconds: number;
}) {
  return (
    <div className="tm-row overflow-hidden">
      <div
        className="tm-track flex w-max gap-3.5"
        style={{
          animationDuration: `${seconds}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 gap-3.5" aria-hidden={copy === 1 || undefined}>
            {items.map((name) => (
              <TechChip key={`${copy}-${name}`} name={name} hidden={copy === 1} />
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function ExpertiseSection() {
  // Split every tech item into two marquee rows
  const allItems = ABOUT.techCategories.flatMap((g) => g.items);
  const half = Math.ceil(allItems.length / 2);
  const rowA = allItems.slice(0, half);
  const rowB = allItems.slice(half);

  return (
    <section
      aria-labelledby="expertise-heading"
      className="mx-auto w-full max-w-[1440px] px-4 py-24 sm:px-6 lg:px-10 lg:py-36"
    >
      {/* ── Header ── */}
      <Reveal>
        <SectionLabel className="text-ea-muted">What I work with</SectionLabel>
        <h2
          id="expertise-heading"
          className="mt-4 font-ea-display text-[clamp(1.8rem,4vw,3.5rem)] leading-[0.88] font-black tracking-[-0.05em] uppercase"
        >
          My <span className="text-ea-accent">Expertise.</span>
        </h2>
      </Reveal>

      {/* ── Intro line ── */}
      <Reveal delay={0.08}>
        <p className="mt-6 max-w-2xl text-base text-ea-muted leading-relaxed sm:text-lg">
          A full-stack toolkit built over real projects — from pixel-perfect interfaces to
          production-grade back ends and the infrastructure that keeps them running.
        </p>
      </Reveal>

      {/* ── Category cards ── */}
      <div className="mt-14 grid gap-5 lg:mt-18
                      grid-cols-1
                      sm:grid-cols-2
                      lg:grid-cols-3">
        {ABOUT.techCategories.map((group, i) => {
          const style = CARD_STYLE[group.category] ?? FALLBACK;
          return (
            <Reveal key={group.category} delay={0.06 * i}>
              <div className={`rounded-3xl ${style.bg} p-7 sm:p-8 h-full flex flex-col gap-6`}>

                {/* Card header */}
                <div className="flex items-center justify-between">
                  <span className={`inline-flex items-center gap-2 rounded-full border ${style.badge} px-3.5 py-1.5 text-[0.65rem] font-semibold tracking-[0.1em] uppercase text-ea-ink`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                    {group.category}
                  </span>
                  <span className="font-ea-mono text-[0.65rem] tracking-[0.1em] text-ea-ink/40 uppercase">
                    {String(group.items.length).padStart(2, "0")} tools
                  </span>
                </div>

                {/* Tech pills */}
                <ul className="flex flex-wrap gap-2 mt-auto">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-xl border border-ea-ink/15 bg-ea-page/70 px-4 py-2 font-ea-mono text-sm text-ea-ink tracking-[0.03em] hover:bg-ea-ink hover:text-ea-page hover:border-ea-ink transition-colors duration-200 cursor-default"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>

      {/* ── Marquee strip (two rows, opposite directions) ── */}
      <Reveal delay={0.2}>
        <div className="mt-10 rounded-3xl bg-ea-paper border border-ea-ink/10 overflow-hidden py-6">

          <div className="tm-rows relative grid gap-3.5">
            {/* fade masks on left and right edges */}
            <div
              className="pointer-events-none absolute left-0 top-0 h-full w-24 z-10"
              style={{ background: "linear-gradient(to right, #efe9df, transparent)" }}
            />
            <div
              className="pointer-events-none absolute right-0 top-0 h-full w-24 z-10"
              style={{ background: "linear-gradient(to left, #efe9df, transparent)" }}
            />

            <MarqueeRow items={rowA} seconds={34} />
            <MarqueeRow items={rowB} seconds={42} reverse />
          </div>

          {/* label row */}
          <div className="flex items-center justify-center gap-2 mt-5 pb-1">
            <span className="h-px w-8 bg-ea-ink/15" />
            <span className="font-ea-mono text-[0.6rem] tracking-[0.18em] text-ea-muted uppercase">
              Full stack · hover to pause
            </span>
            <span className="h-px w-8 bg-ea-ink/15" />
          </div>
        </div>
      </Reveal>

      <style>{`
        @keyframes tm-scroll {
          to { transform: translateX(calc(-50% - 7px)); } /* 7px = half the 14px gap */
        }
        .tm-track { animation: tm-scroll 34s linear infinite; }
        .tm-rows:hover .tm-track,
        .tm-rows:focus-within .tm-track { animation-play-state: paused; }

        .tm-chip {
          --c: #ff4829;
           
          display: flex; align-items: center; gap: 0.75rem;
          padding: 0.7rem 1.25rem 0.7rem 0.9rem;
          border-radius: 0.9rem; white-space: nowrap; list-style: none;
          background: #8aa5b1;
          border: 1px solid rgb(23 20 18 / 0.12);
          transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
          cursor: default;
        }
        .tm-chip:hover, .tm-chip:focus-visible {
          transform: translateY(-4px);
          border-color: var(--c);
          box-shadow: 0 8px 24px -8px var(--c);
          outline: none;
        }
        .tm-icon {
          font-size: 1.9rem; width: 1.9rem; height: 1.9rem;
          display: grid; place-items: center;
          filter: grayscale(1) opacity(0.5);
          transition: filter 0.2s;
        }
        .tm-chip:hover .tm-icon, .tm-chip:focus-visible .tm-icon { filter: none; }
        .tm-mono {
          font: 700 0.8rem/1 ui-monospace, monospace;
          border-radius: 0.5rem;
          background: rgb(23 20 18 / 0.08); color: #171412; filter: none;
        }
        .tm-chip:hover .tm-mono { background: var(--c); color: #fff; }

        @media (prefers-reduced-motion: reduce) {
          .tm-track { animation: none; width: auto; flex-wrap: wrap; padding: 0 1rem; }
          .tm-track > ul:nth-child(2) { display: none; }
          .tm-chip { transition: none; }
        }
      `}</style>
    </section>
  );
}