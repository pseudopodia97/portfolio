import Image from "next/image";
import Chomper from "./Chomper";
import CareerTrack from "./CareerTrack";
import { ArrowDown, Download } from "./Icons";
import Availability from "./Availability";
import { RESUME } from "../content";

const Hero = () => (
  <section className="overflow-x-clip">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-8">
        <div className="pt-8 sm:pt-12 lg:col-span-7 lg:pb-20">
          <Availability className="mb-7" />
          <h1 className="font-display text-[clamp(2.75rem,16.5vw,6rem)] font-black lowercase leading-[0.94] tracking-[-0.03em]">
            <span className="sr-only">Sarthak Chitade</span>
            <span aria-hidden="true" className="block">sarthak</span>
            {/* The C of Chitade is the chomper. */}
            <span aria-hidden="true" className="block whitespace-nowrap">
              <Chomper eye={false} className="mr-[0.05em] inline-block h-[0.74em] w-[0.74em] align-[-0.03em] text-chomp" />
              hitade
            </span>
          </h1>

          <div className="mt-7 flex items-start gap-4">
            <Image
              src="/Profile_photo.jpg"
              alt=""
              width={112}
              height={112}
              sizes="56px"
              className="mt-1 h-14 w-14 shrink-0 rounded-full object-cover object-[50%_32%] lg:hidden"
            />
            <p className="max-w-[32ch] text-xl leading-snug sm:text-2xl">
              Frontend engineer, 7.5 years in. I find what&apos;s slowing a team down, fix it, then go after the next thing.
            </p>
          </div>
          <p className="mt-4 max-w-[54ch] text-dim">
            React, Next.js and Angular on the frontend, plus the AI agents, tests and release pipelines around it. Based in Pune, India.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={RESUME} download className="group inline-flex items-center gap-2 rounded-full bg-chomp px-6 py-3 font-bold text-night transition-colors duration-200 hover:bg-paper">
              Download resume <Download className="transition-transform duration-200 group-hover:translate-y-0.5" />
            </a>
            <a href="#contact" className="group inline-flex items-center gap-2 rounded-full border border-paper/30 px-6 py-3 font-bold transition-colors duration-200 hover:border-paper">
              Hire me / Book a call <ArrowDown className="transition-transform duration-200 group-hover:translate-y-0.5" />
            </a>
          </div>
        </div>

        <div className="relative hidden h-[33rem] lg:col-span-5 lg:block">
          <Image
            src="/Profile_photo.jpg"
            alt="Sarthak Chitade"
            fill
            priority
            sizes="(min-width: 1024px) 440px, 1px"
            className="portrait object-cover object-[50%_55%]"
          />
        </div>
      </div>

      <div className="hidden md:block lg:-mt-12">
        <CareerTrack variant="wide" />
      </div>
      <div className="mt-12 md:hidden">
        <CareerTrack variant="tall" />
      </div>
    </div>
  </section>
);

export default Hero;
