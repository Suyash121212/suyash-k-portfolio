import { useEffect, useRef, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion } from "motion/react";

export type StackingPanel = {
  /** Anchor for menu links; it marks where the panel starts on the page. */
  id?: string;
  /** Classes for the panel itself. It needs a solid background so it hides the panel below it. */
  className?: string;
  content: ReactNode;
};

export type StackingSectionsProps = {
  panels: StackingPanel[];
  /** How much a panel shrinks while the next one slides over it. */
  shrink?: number;
  /** How much a panel darkens while the next one slides over it, 0 to 1. */
  dim?: number;
  className?: string;
};

type PanelProps = StackingPanel & { last: boolean; shrink: number; dim: number };

function Panel({ id, className = "", content, last, shrink, dim }: PanelProps) {
  const box = useRef<HTMLDivElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const scale = useMotionValue(1);
  const filter = useMotionValue("none");
  const origin = useMotionValue("50% 50%");

  useEffect(() => {
    const el = box.current;
    const marker = end.current;
    if (!el || !marker || reduce) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const height = el.offsetHeight;
      const screen = window.innerHeight;
      // A panel taller than the screen scrolls to its last line before it pins; a shorter one pins at the top.
      el.style.top = `${Math.min(0, screen - height)}px`;
      origin.set(`50% ${Math.round(height > screen ? height - screen / 2 : height / 2)}px`);
      // The marker sits where the next panel starts: 0 as it enters the screen, 1 once it covers this panel.
      const covered = last
        ? 0
        : Math.min(1, Math.max(0, 1 - marker.getBoundingClientRect().top / screen));
      scale.set(1 - covered * shrink);
      filter.set(covered < 0.002 ? "none" : `brightness(${(1 - covered * dim).toFixed(3)})`);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    const observer = new ResizeObserver(schedule);
    observer.observe(el);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      el.style.top = "";
    };
  }, [reduce, last, shrink, dim, scale, filter, origin]);

  return (
    <>
      {id ? <div id={id} aria-hidden /> : null}
      <div ref={box} className="sticky top-0 motion-reduce:static">
        <motion.div
          style={reduce ? {} : { scale, filter, transformOrigin: origin }}
          className={className}
        >
          {content}
        </motion.div>
      </div>
      <div ref={end} aria-hidden />
    </>
  );
}

/**
 * Whole page sections that pile up as you scroll: each one scrolls to its end, pins there, and the
 * next slides up over it while the pinned one shrinks back and darkens a little. Sticky positioning
 * with the shrinking tied to the scroll, so it plays both ways. With reduced motion the sections
 * simply follow one another.
 */
export function StackingSections({
  panels,
  shrink = 0.06,
  dim = 0.45,
  className = "",
}: StackingSectionsProps) {
  return (
    <div className={`relative ${className}`}>
      {panels.map((panel, i) => (
        <Panel
          key={panel.id ?? i}
          {...panel}
          last={i === panels.length - 1}
          shrink={shrink}
          dim={dim}
        />
      ))}
    </div>
  );
}

export default StackingSections;
