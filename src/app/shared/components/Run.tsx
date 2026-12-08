"use client";

import { ReactNode, useEffect, useRef } from "react";
import { m, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import Chomper from "./Chomper";

type Tone = "night" | "chomp";

const ink: Record<Tone, { line: string; chomper: string }> = {
  night: { line: "bg-chomp", chomper: "text-chomp" },
  chomp: { line: "bg-night", chomper: "text-night" },
};

/**
 * A vertical run: a pellet rail down the left of a list of story rows.
 * The chomper travels down the rail as the page scrolls, leaving a solid line behind it.
 */
const Run = ({ tone, label, lead = false, children }: Readonly<{ tone: Tone; label: string; /** Start the rail a little above the first row. */ lead?: boolean; children: ReactNode }>) => {
  const listRef = useRef<HTMLOListElement>(null);
  const chomperRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const height = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 55%", "end 55%"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.5 });
  const progress = reduce ? scrollYProgress : smooth;
  const y = useTransform(() => progress.get() * height.get());

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => height.set(list.offsetHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [height]);

  // Chomp only while the page is moving.
  useEffect(() => {
    if (reduce) return;
    let rest: ReturnType<typeof setTimeout>;
    const stopListening = scrollYProgress.on("change", () => {
      const chomper = chomperRef.current?.firstElementChild;
      if (!chomper) return;
      chomper.setAttribute("data-chomping", "true");
      clearTimeout(rest);
      rest = setTimeout(() => chomper.setAttribute("data-chomping", "false"), 180);
    });
    return () => {
      stopListening();
      clearTimeout(rest);
    };
  }, [reduce, scrollYProgress]);

  return (
    <div className="relative">
      <ol ref={listRef} role="list" aria-label={label} className={lead ? "run run-lead" : "run"}>
        {children}
      </ol>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-9">
        <m.div className={`absolute left-4 top-0 h-full w-1 origin-top rounded-full ${ink[tone].line}`} style={{ scaleY: progress }} />
        <m.div ref={chomperRef} className="absolute left-0 top-0 z-20 -mt-[18px] h-9 w-9" style={{ y }}>
          <Chomper className={`h-full w-full rotate-90 ${ink[tone].chomper}`} />
        </m.div>
      </div>
    </div>
  );
};

export default Run;
