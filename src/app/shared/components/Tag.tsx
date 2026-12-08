import { ReactNode } from "react";

/** A pill for a skill or tool. Takes its colour from the field it sits on. */
const Tag = ({ children }: Readonly<{ children: ReactNode }>) => (
  <span className="inline-block rounded-full border border-[color-mix(in_srgb,currentColor_28%,transparent)] px-3 py-1 text-sm leading-snug">
    {children}
  </span>
);

export default Tag;
