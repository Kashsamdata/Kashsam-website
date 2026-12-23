import { Compass, Target } from "lucide-react";
import { MISSION, VISION } from "./aboutContent";
import SectionHeading, { container } from "./SectionHeading";

// Vision and Mission are rendered exactly as stored in aboutContent.js: do not edit the wording here.
const panels = [
  { title: "Vision", text: VISION, icon: Compass },
  { title: "Mission", text: MISSION, icon: Target },
];

export default function VisionMission() {
  return (
    <section aria-labelledby="about-vm" className="relative isolate overflow-hidden bg-[#0b1b3f] py-16 text-white sm:py-24">
      <div className="pointer-events-none absolute -left-32 -top-32 -z-10 h-96 w-96 rounded-full bg-sky-500/20 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-40 right-0 -z-10 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" aria-hidden="true" />
      <div className={container}>
        <SectionHeading id="about-vm" label="Vision & mission" heading="What we stand for." light align="center" />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {panels.map(({ title, text, icon: Icon }) => (
            <article key={title} className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm sm:p-10">
              <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-sky-400 to-indigo-400" aria-hidden="true" />
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-400/15 text-sky-300"><Icon size={22} aria-hidden="true" /></span>
                <h3 className="text-sm font-bold uppercase tracking-[0.3em] text-sky-300">{title}</h3>
              </div>
              <p className="mt-8 text-xl font-semibold leading-[1.6] text-white sm:text-2xl sm:leading-[1.55]">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
