import { approach } from "./aboutContent";
import SectionHeading, { container } from "./SectionHeading";

// Connected five-step process: horizontal on desktop, vertical on mobile.
export default function Approach() {
  return (
    <section aria-labelledby="about-approach" className="bg-white py-16 sm:py-20">
      <div className={container}>
        <SectionHeading id="about-approach" label={approach.label} heading={approach.heading} align="center" />
        <ol className="relative mt-14 grid gap-8 lg:grid-cols-5 lg:gap-6">
          <div className="absolute bottom-6 left-6 top-6 w-px bg-linear-to-b from-sky-300 to-indigo-300 lg:bottom-auto lg:left-[10%] lg:right-[10%] lg:top-7 lg:h-px lg:w-auto lg:bg-linear-to-r" aria-hidden="true" />
          {approach.steps.map(({ title, text, icon: Icon }, i) => (
            <li key={title} className="group relative flex gap-5 lg:flex-col lg:items-center lg:text-center">
              <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-sky-200 bg-white text-sky-700 ring-8 ring-white transition duration-300 group-hover:border-sky-600 group-hover:bg-sky-600 group-hover:text-white lg:h-14 lg:w-14">
                <Icon size={20} aria-hidden="true" />
              </span>
              <div className="lg:mt-5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-sky-700">Step {i + 1}</p>
                <h3 className="mt-1 text-lg font-bold text-[#0b1b3f]">{title}</h3>
                <p className="mt-1.5 text-[15px] leading-7 text-slate-600">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
