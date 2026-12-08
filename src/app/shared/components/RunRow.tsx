import { ReactNode } from "react";

type Props = Readonly<{
  id: string;
  title: string;
  /** Colour for the title, when the row belongs to a stop with its own ink. */
  titleClassName?: string;
  meta?: ReactNode;
  /** What sits on the rail beside the title: a stop dot or an ordinal. */
  marker: ReactNode;
  /** Draw this row's stretch of rail as a pencil line instead of pellets. */
  sketched?: boolean;
  /** Tighter spacing, for long lists of short rows. */
  compact?: boolean;
  children: ReactNode;
}>;

const RunRow = ({ id, title, titleClassName = "", meta, marker, sketched = false, compact = false, children }: Props) => (
  <li id={id} className={[sketched && "sketched", compact && "compact"].filter(Boolean).join(" ") || undefined}>
    {sketched && (
      <svg aria-hidden="true" focusable="false" viewBox="0 0 16 100" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeLinecap="round" className="absolute left-[10px] top-[-3rem] h-[calc(100%+3rem)] w-4 overflow-visible text-paper">
        <path d="M8 0C4 9 12 17 8 27S4 44 9 55 5 78 8 100" strokeWidth="2.2" opacity="0.85" vectorEffect="non-scaling-stroke" />
        <path d="M9 0C12 11 5 20 8 30S12 47 7 58 11 80 8 100" strokeWidth="1.4" opacity="0.4" vectorEffect="non-scaling-stroke" />
      </svg>
    )}
    <span aria-hidden="true" className="absolute left-[18px] top-[0.95rem] z-10 -translate-x-1/2 -translate-y-1/2">
      {marker}
    </span>
    <div className="lg:grid lg:grid-cols-12 lg:gap-x-10">
      <div className="lg:col-span-5">
        <h3 className={`font-display text-xl font-bold leading-[1.2] [text-wrap:balance] sm:text-2xl ${titleClassName}`}>{title}</h3>
        {meta && <p className="mt-2 text-sm text-dim">{meta}</p>}
      </div>
      <div className="mt-4 max-w-measure space-y-4 lg:col-span-7 lg:mt-1">{children}</div>
    </div>
  </li>
);

export default RunRow;
