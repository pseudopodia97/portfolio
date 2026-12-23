/** A small badge that says Sarthak is open to work now. */
const Availability = ({ className = "" }: { className?: string }) => (
  <p className={`inline-flex items-center gap-2.5 rounded-2xl border border-spot-green/40 px-3.5 py-1.5 text-[0.8125rem] leading-snug sm:rounded-full sm:px-4 sm:text-sm ${className}`}>
    <span aria-hidden="true" className="relative flex h-2.5 w-2.5 shrink-0">
      <span className="absolute inset-0 rounded-full bg-spot-green opacity-60 motion-safe:animate-ping" />
      <span className="relative h-2.5 w-2.5 rounded-full bg-spot-green" />
    </span>
    <span>
      Available now: <span className="whitespace-nowrap">freelance, contract</span> and <span className="whitespace-nowrap">full-time</span>
    </span>
  </p>
);

export default Availability;
