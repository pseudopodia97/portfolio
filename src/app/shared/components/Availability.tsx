import Chomper from "./Chomper";

/** What the chomper goes after next: a small stretch of track that leads to the contact section. */
const Availability = ({ className = "" }: { className?: string }) => (
  <a href="#contact" className={`chomp-on-hover group inline-flex items-center gap-3 py-2 text-sm ${className}`}>
    <span aria-hidden="true" className="flex shrink-0 items-center gap-[7px]">
      <Chomper className="h-5 w-5 text-chomp" />
      {[0, 1, 2].map((i) => (
        <span key={i} className="h-[5px] w-[5px] rounded-full bg-[var(--pellet)]" />
      ))}
    </span>
    <span className="link">
      Available now: <span className="whitespace-nowrap">freelance, contract</span> and <span className="whitespace-nowrap">full-time</span>
    </span>
  </a>
);

export default Availability;
