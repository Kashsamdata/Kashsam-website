import { MapPin } from "lucide-react";
import { globalOutlook } from "./aboutContent";
import { GlobalNetwork } from "./Visuals";
import SectionHeading, { container } from "./SectionHeading";

export default function GlobalOutlook() {
  return (
    <section aria-labelledby="about-global" className="relative isolate overflow-hidden bg-linear-to-br from-[#0b1b3f] via-[#0c2a52] to-[#0b1b3f] py-16 text-white sm:py-20">
      <div className={`${container} grid items-center gap-12 lg:grid-cols-[.85fr_1.15fr]`}>
        <div>
          <SectionHeading id="about-global" label={globalOutlook.label} heading={globalOutlook.heading} intro={globalOutlook.text} light />
          <p className="mt-8 text-xs font-bold uppercase tracking-[0.16em] text-sky-300">{globalOutlook.note}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {globalOutlook.regions.map(({ name }) => (
              <li key={name} className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-sm font-semibold">
                <MapPin size={14} className="text-sky-300" aria-hidden="true" /> {name}
              </li>
            ))}
          </ul>
        </div>
        <GlobalNetwork regions={globalOutlook.regions} />
      </div>
    </section>
  );
}
