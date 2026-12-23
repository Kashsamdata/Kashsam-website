import { story } from "./aboutContent";
import SectionHeading, { container } from "./SectionHeading";

// Horizontal storytelling timeline: three stages taken from the company's own story text.
export default function OurStory() {
  return (
    <section id="our-story" aria-labelledby="about-story" className="scroll-mt-20 bg-linear-to-b from-sky-50/70 to-white py-16 sm:py-20">
      <div className={container}>
        <SectionHeading id="about-story" label={story.label} heading={story.heading} />
        <ol className="relative mt-12 grid gap-10 lg:grid-cols-3 lg:gap-8">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-linear-to-r from-sky-300 via-sky-500 to-indigo-400 lg:block" aria-hidden="true" />
          {story.stages.map(({ tag, title, text, icon: Icon }, i) => (
            <li key={title} className="relative">
              <div className="flex items-center gap-4">
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-sky-500 bg-white text-sky-700 ring-8 ring-sky-50">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span className="rounded-full bg-[#0b1b3f] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-white">{tag}</span>
                <span className="text-xs font-semibold text-slate-400 lg:hidden">Stage {i + 1}</span>
              </div>
              <h3 className="mt-6 text-xl font-bold text-[#0b1b3f]">{title}</h3>
              <p className="mt-3 text-[15px] leading-7 text-slate-600">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
