import { ArrowDown, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { hero } from "./aboutContent";
import { container, focusRing } from "./SectionHeading";

export default function Hero() {
  return (
    <section aria-labelledby="about-hero" className="relative isolate overflow-hidden bg-linear-to-b from-sky-50/80 via-white to-white">
      <div className={`${container} pb-14 pt-8 lg:pb-20`}>
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500">
          <Link to="/" className={`rounded hover:text-sky-700 ${focusRing}`}>Home</Link>
          <ChevronRight size={13} aria-hidden="true" />
          <span className="font-semibold text-slate-800" aria-current="page">About us</span>
        </nav>

        <div className="mt-10 grid items-center gap-12 lg:mt-12 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-sky-700">
              <span className="h-px w-6 bg-sky-600" aria-hidden="true" />
              {hero.label}
            </p>
            <h1 id="about-hero" className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-[#0b1b3f] sm:text-5xl lg:text-[3.3rem]">
              {hero.heading}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">{hero.text}</p>
            <a href="#our-story" className={`mt-8 inline-flex items-center gap-2 rounded-xl bg-[#0284c7] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#0369a1] ${focusRing}`}>
              {hero.cta} <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>

          <figure className="relative">
            <div className="relative overflow-hidden rounded-2xl">
              <img src={hero.image} alt={hero.imageAlt} className="h-80 w-full object-cover sm:h-112" />
              <div className="absolute inset-0 bg-linear-to-tr from-[#0b1b3f]/75 via-[#0b1b3f]/20 to-sky-500/10" aria-hidden="true" />
              <ul className="absolute bottom-5 left-5 right-5 flex flex-wrap gap-2">
                {hero.chips.map((chip) => (
                  <li key={chip} className="rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">{chip}</li>
                ))}
              </ul>
            </div>
            <div className="absolute -left-4 -top-4 -z-10 h-32 w-32 rounded-2xl bg-sky-100 sm:-left-6 sm:-top-6" aria-hidden="true" />
            <div className="absolute -bottom-4 -right-4 -z-10 h-24 w-40 rounded-2xl border-2 border-sky-200 sm:-bottom-6 sm:-right-6" aria-hidden="true" />
          </figure>
        </div>
      </div>
    </section>
  );
}
