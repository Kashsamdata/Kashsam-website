import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { strength } from "./aboutContent";
import SectionHeading, { container, focusRing } from "./SectionHeading";

// Original "Our Strength" text, with four photo-led capability areas.
export default function Strength() {
  const [lead, ...rest] = strength.paragraphs;
  return (
    <section aria-labelledby="about-strength" className="bg-white py-16 sm:py-20">
      <div className={container}>
        <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading id="about-strength" label={strength.label} heading={strength.heading} />
            <p className="mt-6 text-xl font-semibold leading-8 text-[#0b1b3f]">{lead}</p>
            <Link to={strength.cta.path} className={`mt-8 inline-flex items-center gap-2 rounded-xl bg-[#0284c7] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#0369a1] ${focusRing}`}>
              {strength.cta.label} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="space-y-4 text-base leading-8 text-slate-600 lg:pt-10">
            {rest.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {strength.areas.map(({ title, text, image, imageAlt }, i) => (
            <li key={title} className="group relative isolate flex min-h-80 flex-col justify-end overflow-hidden rounded-2xl p-6 text-white">
              <img src={image} alt={imageAlt} loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-700 motion-safe:group-hover:scale-105" />
              <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#0b1b3f] via-[#0b1b3f]/70 to-[#0b1b3f]/10" aria-hidden="true" />
              <span className="absolute left-6 top-6 text-sm font-bold text-sky-300">0{i + 1}</span>
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-200">{text}</p>
              <span className="mt-4 h-0.5 w-10 bg-sky-400 transition-all duration-300 group-hover:w-20" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
