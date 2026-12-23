"use client";

import { useEffect, useState } from "react";
import Chomper from "../shared/components/Chomper";
import { ArrowRight, ArrowUp, ArrowUpRight, Check, Copy, Download } from "../shared/components/Icons";
import { EMAIL, HIRE_MAILTO, LINKEDIN, RESUME } from "../shared/content";

const ghost = "group inline-flex items-center gap-2 rounded-full border border-paper/30 px-6 py-3 font-bold transition-colors duration-200 hover:border-paper";

const Footer = () => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timeoutId = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timeoutId);
  }, [copied]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {}
  }

  const [name, domain] = EMAIL.split("@");

  return (
    <footer id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl px-5 pb-10 pt-24 sm:px-8 sm:pt-36">
      {/* The last stretch of track. The chomper eats when the email is copied. */}
      <div aria-hidden="true" className="flex items-center gap-3">
        <Chomper chomping={copied} className="h-12 w-12 shrink-0 text-chomp sm:h-14 sm:w-14" />
        <span className="h-3 flex-1 bg-[radial-gradient(circle_at_center,theme(colors.night.line)_3.5px,transparent_4px)] bg-[length:28px_12px] bg-repeat-round" />
      </div>

      <h2 id="contact-title" className="h2 mt-12 max-w-[17ch]">
        What&apos;s slowing your team down?
      </h2>
      <p className="mt-5 max-w-measure text-dim">Freelance, contract or full-time. I reply within a day.</p>
      <p className="mt-2 max-w-measure text-sm text-dim">Based in Pune, India. Remote, hybrid in Pune, or relocation with visa sponsorship.</p>

      <a href={`mailto:${EMAIL}`} className="mt-10 block w-fit font-display text-[clamp(0.95rem,4.9vw,3.5rem)] font-bold leading-tight tracking-[-0.02em] transition-colors duration-200 hover:text-chomp">
        {name}
        <span className="text-chomp">@</span>
        {domain}
      </a>

      <div className="mt-9 flex flex-wrap gap-3">
        <a href={HIRE_MAILTO} className="group inline-flex items-center gap-2 rounded-full bg-chomp px-6 py-3 font-bold text-night transition-colors duration-200 hover:bg-paper">
          Hire me / Book a call <ArrowRight className="transition-transform duration-200 group-hover:translate-x-0.5" />
        </a>
        <button type="button" onClick={copyEmail} className={ghost}>
          <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
          {copied ? <Check /> : <Copy />}
        </button>
        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={ghost}>
          LinkedIn <ArrowUpRight className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <a href={RESUME} download className={ghost}>
          Resume <Download className="transition-transform duration-200 group-hover:translate-y-0.5" />
        </a>
      </div>

      <div className="pellet-top mt-20 flex flex-wrap items-center justify-between gap-4 pt-8 text-sm text-dim">
        <p>© {new Date().getFullYear()} Sarthak Chitade</p>
        <a href="#top" className="group inline-flex items-center gap-1.5 py-2 transition-colors duration-200 hover:text-paper">
          Back to the start <ArrowUp className="transition-transform duration-200 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
