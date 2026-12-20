import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

export type StaggerProject = {
  title: string;
  kind: string;
  year: string;
  tags: string[];
  /** Background class of the card while it is not in the centre. */
  tone: string;
};

type Card = StaggerProject & { key: number; number: number; copy: boolean };

const CORNER = 50;
const MIN_CARDS = 8;

/** Repeats the projects so the row of cards always reaches both edges. */
function buildCards(projects: StaggerProject[]): Card[] {
  const cards: Card[] = [];
  if (projects.length === 0) return cards;
  while (cards.length < MIN_CARDS) {
    const copy = cards.length > 0;
    projects.forEach((project, index) => {
      cards.push({ ...project, key: cards.length, number: index + 1, copy });
    });
  }
  // Start with the first project in the centre.
  const half = Math.ceil(cards.length / 2);
  return [...cards.slice(-half), ...cards.slice(0, cards.length - half)];
}

type ProjectCardProps = {
  card: Card;
  position: number;
  size: number;
  onMove: (steps: number) => void;
};

function ProjectCard({ card, position, size, onMove }: ProjectCardProps) {
  const isCenter = position === 0;
  const odd = position % 2 !== 0;
  return (
    <div
      onClick={() => onMove(position)}
      data-center={isCenter}
      aria-hidden={!isCenter}
      className={cn(
        "absolute top-1/2 left-1/2 flex cursor-pointer flex-col border-2 p-7 transition-all duration-500 ease-in-out sm:p-8",
        isCenter
          ? "z-10 border-ea-ink bg-ea-ink text-ea-page"
          : cn("z-0 border-ea-ink/15 text-ea-ink hover:border-ea-accent", card.tone),
      )}
      style={{
        width: size,
        height: size,
        clipPath: `polygon(${CORNER}px 0%, calc(100% - ${CORNER}px) 0%, 100% ${CORNER}px, 100% 100%, calc(100% - ${CORNER}px) 100%, ${CORNER}px 100%, 0 100%, 0 0)`,
        transform: `translate(-50%, -50%) translateX(${(size / 1.5) * position}px) translateY(${isCenter ? -65 : odd ? 15 : -15}px) rotate(${isCenter ? 0 : odd ? 2.5 : -2.5}deg)`,
      }}
    >
      <span
        aria-hidden
        className={cn(
          "absolute block origin-top-right rotate-45",
          isCenter ? "bg-ea-page/30" : "bg-ea-ink/15",
        )}
        style={{ right: -2, top: CORNER - 2, width: Math.sqrt(2 * CORNER * CORNER), height: 2 }}
      />
      <div className="flex items-baseline justify-between pr-10 font-ea-mono text-xs tracking-[0.08em] uppercase">
        <span className={isCenter ? "text-ea-accent" : "text-ea-ink/60"}>
          {String(card.number).padStart(2, "0")}
        </span>
        <span className={isCenter ? "text-ea-page/60" : "text-ea-ink/60"}>
          {card.kind} · {card.year}
        </span>
      </div>
      <h3 className="mt-8 font-ea-display text-4xl leading-[0.95] font-black tracking-[-0.04em] break-words uppercase sm:text-5xl">
        {card.title}
      </h3>
      <ul className="mt-auto flex flex-wrap gap-2">
        {card.tags.map((tag) => (
          <li
            key={tag}
            className={cn(
              "rounded-full border px-3 py-1 font-ea-mono text-[0.7rem] tracking-[0.04em] uppercase",
              isCenter ? "border-ea-page/30" : "border-ea-ink/25",
            )}
          >
            {tag}
          </li>
        ))}
      </ul>
    </div>
  );
}

const ARROW =
  "flex h-14 w-14 items-center justify-center border-2 border-ea-ink/20 bg-ea-page text-ea-ink transition-colors hover:border-ea-ink hover:bg-ea-ink hover:text-ea-page focus-visible:ring-2 focus-visible:ring-ea-accent focus-visible:ring-offset-2 focus-visible:outline-hidden";

/** A row of tilted project cards; the centre card is the selected one. */
export function StaggerProjects({ projects }: { projects: StaggerProject[] }) {
  const [size, setSize] = useState(365);
  const [cards, setCards] = useState(() => buildCards(projects));
  const nextKey = useRef(cards.length);

  const move = (steps: number) => {
    if (steps === 0) return;
    const list = [...cards];
    for (let i = Math.abs(steps); i > 0; i--) {
      const item = steps > 0 ? list.shift() : list.pop();
      if (!item) return;
      // A fresh key lets the card re-enter from the other side.
      const moved = { ...item, key: nextKey.current++ };
      if (steps > 0) list.push(moved);
      else list.unshift(moved);
    }
    setCards(list);
  };

  useEffect(() => {
    const update = () => setSize(window.matchMedia("(min-width: 640px)").matches ? 365 : 290);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const middle = Math.ceil(cards.length / 2);

  return (
    <div className="relative h-[600px] w-full overflow-hidden">
      {cards.map((card, index) => (
        <ProjectCard
          key={card.key}
          card={card}
          position={index - middle}
          size={size}
          onMove={move}
        />
      ))}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        <button
          type="button"
          onClick={() => move(-1)}
          className={ARROW}
          aria-label="Previous project"
        >
          <ChevronLeft />
        </button>
        <button type="button" onClick={() => move(1)} className={ARROW} aria-label="Next project">
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}
