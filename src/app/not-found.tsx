import type { Metadata } from "next";
import Link from "next/link";
import Chomper from "./shared/components/Chomper";
import { ArrowRight } from "./shared/components/Icons";

export const metadata: Metadata = { title: "Page not found | Sarthak Chitade" };

/** 404: the chomper got here first. */
export default function NotFound() {
  return (
    <section aria-labelledby="not-found-title" className="mx-auto max-w-6xl px-5 pt-12 sm:px-8 sm:pt-20">
      {/* An eaten stretch of track: nothing left ahead of the chomper. */}
      <div aria-hidden="true" className="chomp-on-hover flex items-center">
        <span className="h-[7px] w-24 rounded-full bg-chomp sm:w-48" />
        <Chomper className="-ml-2 h-20 w-20 shrink-0 text-chomp sm:h-28 sm:w-28" />
      </div>
      <h1 id="not-found-title" className="h2 mt-10 max-w-[14ch]">
        This page got eaten.
      </h1>
      <p className="mt-5 max-w-measure text-dim">Nothing lives at this address. It may have moved, or the link may be wrong.</p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link href="/" className="group inline-flex items-center gap-2 rounded-full bg-chomp px-6 py-3 font-bold text-night transition-colors duration-200 hover:bg-paper">
          Back to the start <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
        <Link href="/projects" className="group inline-flex items-center gap-2 rounded-full border border-paper/30 px-6 py-3 font-bold transition-colors duration-200 hover:border-paper">
          See all projects <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </section>
  );
}
