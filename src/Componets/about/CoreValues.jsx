import { values } from "./aboutContent";
import SectionHeading, { container } from "./SectionHeading";

// Editorial list: heading on the left, five principles as ruled rows with line icons.
export default function CoreValues() {
  return (
    <section aria-labelledby="about-values" className="bg-white py-16 sm:py-20">
      <div className={`${container} grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="about-values" label={values.label} heading={values.heading} />
        </div>
        <ol className="divide-y divide-slate-200 border-y border-slate-200">
          {values.items.map(({ title, text, icon: Icon }, i) => (
            <li key={title} className="group grid grid-cols-[auto_1fr] gap-5 py-6 sm:grid-cols-[3rem_auto_1fr] sm:items-start sm:gap-6">
              <span className="hidden pt-1 text-sm font-bold text-slate-300 transition group-hover:text-sky-600 sm:block">0{i + 1}</span>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-100 text-sky-700 transition group-hover:border-sky-600 group-hover:bg-sky-600 group-hover:text-white">
                <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-[#0b1b3f]">{title}</h3>
                <p className="mt-1.5 text-[15px] leading-7 text-slate-600">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
