import { ReactNode } from "react";

// A plain label for a skill or technology. Deliberately not underlined, so it can't be mistaken for a link.
const Tag = ({ children }: Readonly<{ children: ReactNode }>) => (
  <span className="text-sm text-gray-200 bg-neutral-800 px-2 py-0.5">{children}</span>
);

export default Tag;
