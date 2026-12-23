import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { capabilities } from "./aboutContent";
import SectionHeading, { container, focusRing } from "./SectionHeading";

// Capability grid: a bordered matrix (not floating cards), each cell linking to its service page.
export default function Capabilities() {
  return (
    <section id="about-capabilities" aria-labelledby="about-cap" className="scroll-mt-24 bg-[#f4f9fd] py-16 sm:py-20">
      <div className={container}>
        <SectionHeading id="about-cap" label={capabilities.label} heading={capabilities.heading} intro={capabilities.intro} />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-sky-100 bg-sky-100 sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.items.map(({ title, text, icon: Icon, path }, i) => (
            <li key={title} className={i === 0 ? "sm:col-span-2" : ""}>
              <Link to={path} className={`group flex h-full flex-col bg-white p-6 transition hover:bg-sky-50 sm:p-7 ${focusRing}`}>
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-700 transition group-hover:bg-sky-600 group-hover:text-white">
                    <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <ArrowUpRight size={18} className="text-slate-300 transition group-hover:text-sky-600" aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-lg font-bold leading-snug text-[#0b1b3f]">{title}</h3>
                <p className="mt-2 text-[15px] leading-7 text-slate-600">{text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
