import Chomper from "./Chomper";

/** A drawing of the status line, not a screenshot: no real session values. */
const StatusLine = ({ dense = false }: { /** For narrow columns: fewer pellets on small screens. */ dense?: boolean }) => (
  <div
    role="img"
    aria-label="Drawing of the status line: a chomper eating a row of pellets, followed by git, time and cost readouts."
    className="chomp-on-hover flex w-fit max-w-full items-center gap-x-3 overflow-hidden whitespace-nowrap rounded-full bg-night-raised px-4 py-3 font-mono text-xs sm:gap-x-4 sm:px-5"
  >
    <span className="flex shrink-0 items-center gap-[7px]">
      <Chomper className="h-5 w-5 shrink-0 text-chomp" />
      {Array.from({ length: 7 }, (_, i) => (
        <span key={i} className={`h-[5px] w-[5px] shrink-0 rounded-full bg-chomp ${i > 3 ? (dense ? "hidden sm:block" : "hidden min-[380px]:block") : ""}`} />
      ))}
    </span>
    <span className="text-spot-green">context</span>
    <span className="text-spot-cyan">git</span>
    <span className="text-paper-dim">time</span>
    <span className="text-spot-pink">cost</span>
  </div>
);

export default StatusLine;
