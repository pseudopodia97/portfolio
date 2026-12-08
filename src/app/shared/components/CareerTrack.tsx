"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { animate, useMotionValue, useMotionValueEvent, useReducedMotion, type AnimationPlaybackControls } from "framer-motion";
import { ChomperShape } from "./Chomper";
import { ArrowDown } from "./Icons";
import { stops, toneBg, toneFill, toneText } from "../content";

type Variant = "wide" | "tall";
type Side = "below-start" | "below" | "below-end" | "above" | "right" | "left";
type Geometry = {
  w: number;
  h: number;
  /** Chomper radius in viewBox units. */
  r: number;
  /** Stop dot radius in viewBox units. */
  dot: number;
  /** One point per stop. */
  points: [number, number][];
  /** One cubic curve per gap between stops: c1x c1y c2x c2y x y. */
  curves: number[][];
  /** Unit direction the track carries on in after the last stop. */
  ahead: [number, number];
  sides: Side[];
};

const GEOMETRY: Record<Variant, Geometry> = {
  wide: {
    w: 1200,
    h: 250,
    r: 32,
    dot: 12,
    points: [[60, 170], [380, 90], [720, 170], [1040, 80]],
    curves: [
      [180, 170, 260, 60, 380, 90],
      [500, 120, 600, 205, 720, 170],
      [840, 135, 920, 60, 1040, 80],
    ],
    ahead: [0.986, 0.164],
    sides: ["below-start", "above", "below", "below-end"],
  },
  tall: {
    w: 340,
    h: 470,
    r: 24,
    dot: 9.5,
    points: [[60, 40], [270, 150], [70, 270], [200, 395]],
    curves: [
      [60, 110, 270, 80, 270, 150],
      [270, 230, 70, 190, 70, 270],
      [70, 350, 130, 395, 200, 395],
    ],
    ahead: [1, 0],
    sides: ["right", "left", "right", "below"],
  },
};

const sideClass: Record<Side, string> = {
  "below-start": "left-[calc(50%-0.75rem)] top-full mt-1",
  below: "left-1/2 top-full mt-1 -translate-x-1/2",
  "below-end": "right-[calc(50%-0.75rem)] top-full mt-1",
  above: "bottom-full left-1/2 mb-1 -translate-x-1/2",
  right: "left-full top-1/2 ml-1 -translate-y-1/2",
  left: "right-full top-1/2 mr-1 -translate-y-1/2",
};

const pathFrom = (g: Geometry, first = 0) =>
  `M${g.points[first].join(" ")}` + g.curves.slice(first).map((c) => `C${c.join(" ")}`).join("");

/** The first stretch of the track, redrawn as a slightly unsteady pencil line. */
function sketchPath(g: Geometry, seed: number): string {
  const [x0, y0] = g.points[0];
  const [x1, y1, x2, y2, x3, y3] = g.curves[0];
  const n = 16;
  const pts: [number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const u = 1 - t;
    const x = u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3;
    const y = u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3;
    const dx = 3 * u * u * (x1 - x0) + 6 * u * t * (x2 - x1) + 3 * t * t * (x3 - x2);
    const dy = 3 * u * u * (y1 - y0) + 6 * u * t * (y2 - y1) + 3 * t * t * (y3 - y2);
    const len = Math.hypot(dx, dy) || 1;
    const wobble = i === 0 || i === n ? 0 : Math.sin(i * 2.3 + seed) * 2.6 + Math.sin(i * 5.1 + seed * 2) * 1.3;
    pts.push([x - (dy / len) * wobble, y + (dx / len) * wobble]);
  }
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < n; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2;
    const my = (pts[i][1] + pts[i + 1][1]) / 2;
    d += `Q${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
  }
  return `${d}L${pts[n][0].toFixed(1)} ${pts[n][1].toFixed(1)}`;
}

/** The pellets still to come after the last stop: whatever is next. */
function pelletsAhead(g: Geometry): { x: string; y: string; opacity: number }[] {
  const [x, y] = g.points[g.points.length - 1];
  return [0, 1, 2, 3, 4].map((k) => {
    const distance = g.r + 18 + k * 24;
    return { x: (x + g.ahead[0] * distance).toFixed(1), y: (y + g.ahead[1] * distance).toFixed(1), opacity: 1 - k * 0.2 };
  });
}

const LAST = stops.length - 1;

const CareerTrack = ({ variant }: Readonly<{ variant: Variant }>) => {
  const g = GEOMETRY[variant];
  const reduce = useReducedMotion();

  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const chomperRef = useRef<SVGGElement>(null);

  const fractions = useRef<number[]>(stops.map((_, i) => i / LAST));
  const length = useRef(0);
  const heading = useRef(1);
  /** At rest the chomper stands upright, facing the pellets ahead. */
  const resting = useRef(true);
  const run = useRef(0);
  const controls = useRef<AnimationPlaybackControls | null>(null);

  const progress = useMotionValue(0);
  /** The stop whose card is showing. It follows the chomper. */
  const [shown, setShown] = useState(0);
  const [chomping, setChomping] = useState(false);
  /** The stop the chomper is resting on, if any. Its dot hides so it doesn't show through the mouth. */
  const [parked, setParked] = useState<number | null>(0);
  const [say, setSay] = useState("");

  /** Put the chomper and its trail at a point along the path (0 to 1). */
  const place = useCallback((p: number) => {
    const path = pathRef.current;
    const chomper = chomperRef.current;
    const trail = trailRef.current;
    const total = length.current;
    if (!path || !chomper || !trail || !total) return;

    const at = p * total;
    const pt = path.getPointAtLength(at);
    let deg = 0;
    let mirrored = false;
    if (!resting.current) {
      const a = path.getPointAtLength(Math.max(0, at - 1));
      const b = path.getPointAtLength(Math.min(total, at + 1));
      let hx = (b.x - a.x) * heading.current;
      let hy = (b.y - a.y) * heading.current;
      // Mirror instead of rotating past vertical, so the eye never ends up underneath.
      mirrored = hx < 0;
      if (mirrored) {
        hx = -hx;
        hy = -hy;
      }
      deg = (Math.atan2(hy, hx) * 180) / Math.PI;
    }
    chomper.setAttribute("transform", `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)}) rotate(${deg.toFixed(1)}) scale(${mirrored ? -1 : 1} 1)`);
    // The trail only starts at the first job: the sketchbook stretch stays a pencil line.
    const firstJob = fractions.current[1];
    const eaten = Math.min(1, Math.max(0, (p - firstJob) / (1 - firstJob)));
    trail.style.strokeDashoffset = String(1 - eaten);
  }, []);

  useMotionValueEvent(progress, "change", place);

  // Measure the path, then walk it once: sketchbook to iluminr.
  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const total = path.getTotalLength();
    length.current = total;

    // Find how far along the path each stop sits.
    const samples = 600;
    let from = 0;
    const found = g.points.map(([sx, sy]) => {
      let best = from;
      let bestDistance = Infinity;
      for (let i = from; i <= samples; i++) {
        const pt = path.getPointAtLength((i / samples) * total);
        const distance = (pt.x - sx) ** 2 + (pt.y - sy) ** 2;
        if (distance < bestDistance) {
          bestDistance = distance;
          best = i;
        }
      }
      from = best;
      return best / samples;
    });
    found[0] = 0;
    found[LAST] = 1;
    fractions.current = found;

    const visible = wrapRef.current?.offsetParent != null;
    if (reduce || !visible) {
      resting.current = true;
      progress.set(1);
      place(1);
      setParked(LAST);
      setShown(LAST);
      return;
    }

    resting.current = true;
    progress.set(0);
    place(0);
    setParked(0);
    setShown(0);
    const id = ++run.current;
    let pause: ReturnType<typeof setTimeout>;
    const wait = (ms: number) => new Promise<void>((resolve) => { pause = setTimeout(resolve, ms); });

    (async () => {
      await wait(900);
      for (let i = 1; i <= LAST; i++) {
        if (run.current !== id) return;
        resting.current = false;
        setChomping(true);
        setParked(null);
        controls.current = animate(progress, found[i], { duration: 1.15, ease: [0.5, 0, 0.2, 1] });
        await controls.current;
        if (run.current !== id) return;
        setChomping(false);
        setParked(i);
        setShown(i);
        if (i < LAST) await wait(420);
      }
      resting.current = true;
      place(progress.get());
    })();

    return () => {
      run.current++;
      clearTimeout(pause);
      controls.current?.stop();
    };
  }, [g, reduce, place, progress]);

  const goTo = (index: number) => {
    const stop = stops[index];
    const id = ++run.current;
    controls.current?.stop();
    setShown(index);
    setSay(`${stop.name}, ${stop.when}. ${stop.blurb}`);

    const settle = () => {
      setChomping(false);
      setParked(index);
      heading.current = 1;
      resting.current = true;
      place(progress.get());
    };

    const from = progress.get();
    const to = fractions.current[index];
    if (reduce || from === to) {
      progress.set(to);
      settle();
      return;
    }

    heading.current = to > from ? 1 : -1;
    resting.current = false;
    setChomping(true);
    setParked(null);
    controls.current = animate(progress, to, { duration: 0.4 + Math.abs(to - from) * 1.5, ease: [0.5, 0, 0.2, 1] });
    controls.current.then(() => {
      if (run.current === id) settle();
    });
  };

  const stop = stops[shown];
  const full = pathFrom(g);

  return (
    <div>
      <div ref={wrapRef} className="relative" style={{ aspectRatio: `${g.w} / ${g.h}` }}>
        <svg viewBox={`0 0 ${g.w} ${g.h}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true" focusable="false">
          {/* Uneaten pellets, from the first job onwards. */}
          <path d={pathFrom(g, 1)} fill="none" className="stroke-night-line" strokeWidth="8" strokeLinecap="round" strokeDasharray="0.1 24" />
          {/* What comes next: a few pellets past the last stop. */}
          {pelletsAhead(g).map((pellet) => (
            <circle key={pellet.x} cx={pellet.x} cy={pellet.y} r="4" className="fill-night-line" opacity={pellet.opacity} />
          ))}
          {/* The sketchbook stretch: two pencil passes. */}
          <path d={sketchPath(g, 1)} pathLength={1} fill="none" className="sketch-line stroke-paper" strokeWidth="2.6" strokeLinecap="round" opacity="0.9" />
          <path d={sketchPath(g, 4)} pathLength={1} fill="none" className="sketch-line stroke-paper" strokeWidth="1.4" strokeLinecap="round" opacity="0.4" />
          {/* The measured path, and the trail the chomper leaves on it. */}
          <path ref={pathRef} d={full} fill="none" stroke="none" />
          <path ref={trailRef} d={pathFrom(g, 1)} pathLength={1} fill="none" className="stroke-chomp" strokeWidth="7" strokeDasharray="1" style={{ strokeDashoffset: 1 }} />
          {g.points.map(([x, y], i) => (
            <circle key={stops[i].id} cx={x} cy={y} r={g.dot} className={`${toneFill[stops[i].tone]} stroke-night ${parked === i ? "opacity-0" : ""}`} strokeWidth="4" />
          ))}
          <g ref={chomperRef} className="chomper text-chomp" data-chomping={chomping} transform={`translate(${g.points[0].join(" ")})`}>
            <g transform={`scale(${g.r / 50})`}>
              <ChomperShape />
            </g>
          </g>
        </svg>

        <div role="group" aria-label="Career stops">
          {stops.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => goTo(i)}
              aria-pressed={shown === i}
              className="group absolute h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{ left: `${(g.points[i][0] / g.w) * 100}%`, top: `${(g.points[i][1] / g.h) * 100}%` }}
            >
              <span
                className={`absolute flex items-baseline gap-2 whitespace-nowrap rounded-full border px-3 py-1 transition-colors duration-200 ${sideClass[g.sides[i]]} ${
                  shown === i ? `${toneBg[s.tone]} border-transparent text-night` : "border-paper/30 text-paper group-hover:border-paper"
                }`}
              >
                <span className="font-display text-sm font-bold">{s.name}</span>
                <span className={`num text-xs ${shown === i ? "" : "text-dim"}`}>{s.when}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 min-h-[12.5rem] sm:min-h-[9rem] md:mt-16">
        <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className={`font-display text-lg font-bold ${toneText[stop.tone]}`}>{stop.name}</span>
          <span className="num text-sm text-dim">{stop.when}</span>
        </p>
        <p className="mt-2 max-w-measure">{stop.blurb}</p>
        <a href={stop.href} className="link mt-3 inline-flex items-center gap-1.5 py-1 font-bold">
          Read this part <ArrowDown />
        </a>
      </div>
      <p className="sr-only" role="status" aria-live="polite">{say}</p>
    </div>
  );
};

export default CareerTrack;
