import { CalendarDays, Quote } from "lucide-react";
import { whoWeAre } from "./aboutContent";
import SectionHeading, { container } from "./SectionHeading";

// Editorial split: original company introduction on the left, photograph and "why data" note on the right.
export default function WhoWeAre() {
  return (
    <section aria-labelledby="about-who" className="border-t border-slate-100 bg-white py-16 sm:py-20">
      <div className={`${container} grid gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-16`}>
        <div>
          <SectionHeading id="about-who" label={whoWeAre.label} heading={whoWeAre.heading} />
          <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-800">
            <CalendarDays size={16} aria-hidden="true" /> {whoWeAre.incorporated}
          </p>
          <p className="mt-6 text-lg font-medium leading-8 text-[#0b1b3f]">{whoWeAre.intro}</p>
          <div className="mt-5 space-y-4 text-base leading-8 text-slate-600">
            {whoWeAre.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
          <dl className="mt-8 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200">
            {whoWeAre.facts.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse justify-end bg-white p-4">
                <dt className="mt-1 text-xs font-medium leading-5 text-slate-500">{label}</dt>
                <dd className="text-2xl font-extrabold text-sky-700">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col gap-5">
          <img src={whoWeAre.image} alt={whoWeAre.imageAlt} loading="lazy" className="h-72 w-full rounded-2xl object-cover sm:h-96" />
          <blockquote className="rounded-2xl border-l-4 border-sky-600 bg-[#f4f9fd] p-6">
            <Quote size={22} className="text-sky-600" aria-hidden="true" />
            <p className="mt-3 text-[15px] leading-7 text-slate-700">{whoWeAre.whyData}</p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
