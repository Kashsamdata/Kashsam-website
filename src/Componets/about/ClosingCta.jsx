import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { closing } from "./aboutContent";
import { container, focusRing } from "./SectionHeading";

export default function ClosingCta() {
  return (
    <section aria-labelledby="about-cta" className="bg-white py-16 sm:py-20">
      <div className={container}>
        <div className="relative isolate overflow-hidden rounded-4xl bg-linear-to-br from-[#0284c7] to-[#1e3a8a] px-6 py-12 text-center text-white sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.18),transparent_40%),radial-gradient(circle_at_80%_90%,rgba(56,189,248,0.35),transparent_45%)]" aria-hidden="true" />
          <h2 id="about-cta" className="text-3xl font-bold tracking-[-0.02em] sm:text-[2.5rem]">{closing.heading}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-sky-50 sm:text-lg">{closing.text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/services" className={`inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#0369a1] transition hover:bg-sky-50 ${focusRing}`}>
              Explore Our Services <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/contact" className={`inline-flex items-center gap-2 rounded-xl border border-white/50 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10 ${focusRing}`}>
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
