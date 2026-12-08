/** One icon family: 2px round strokes on a 24px grid, sized by the text around them. */

type IconProps = { className?: string };

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};

const size = "inline-block h-[1.05em] w-[1.05em] shrink-0 align-[-0.15em]";

export const ArrowDown = ({ className = "" }: IconProps) => (
  <svg {...base} className={`${size} ${className}`}><path d="M12 5v14M6 13l6 6 6-6" /></svg>
);

export const ArrowUp = ({ className = "" }: IconProps) => (
  <svg {...base} className={`${size} ${className}`}><path d="M12 19V5M6 11l6-6 6 6" /></svg>
);

export const ArrowRight = ({ className = "" }: IconProps) => (
  <svg {...base} className={`${size} ${className}`}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

export const ArrowLeft = ({ className = "" }: IconProps) => (
  <svg {...base} className={`${size} ${className}`}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
);

export const ArrowUpRight = ({ className = "" }: IconProps) => (
  <svg {...base} className={`${size} ${className}`}><path d="M7 17 17 7M8 7h9v9" /></svg>
);

export const Download = ({ className = "" }: IconProps) => (
  <svg {...base} className={`${size} ${className}`}><path d="M12 4v11M7 11l5 5 5-5M5 20h14" /></svg>
);

export const Copy = ({ className = "" }: IconProps) => (
  <svg {...base} className={`${size} ${className}`}><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 0 1 2-2h8" /></svg>
);

export const Check = ({ className = "" }: IconProps) => (
  <svg {...base} className={`${size} ${className}`}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);
