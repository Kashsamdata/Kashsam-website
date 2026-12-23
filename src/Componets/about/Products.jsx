import { ArrowUpRight, Check } from "lucide-react";
import { products } from "./aboutContent";
import SectionHeading, { container, focusRing } from "./SectionHeading";

export default function Products() {
  return (
    <section aria-labelledby="about-products" className="bg-linear-to-b from-white to-sky-50/60 py-16 sm:py-20">
      <div className={container}>
        <SectionHeading id="about-products" label={products.label} heading={products.heading} intro={products.text} />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {products.items.map((p) => (
            <article key={p.name} className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-xl hover:shadow-sky-900/5">
              <div className={`relative bg-linear-to-br ${p.accent} p-6 text-white`}>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">{p.audience}</span>
                  {p.logo ? (
                    <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5">
                      <img src={p.logo} alt={`${p.name} logo`} className="h-full w-full object-contain" />
                    </span>
                  ) : (
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15"><p.icon size={24} aria-hidden="true" /></span>
                  )}
                </div>
                <h3 className="mt-8 text-2xl font-bold">{p.name}</h3>
                <p className="mt-1 text-sm font-semibold text-white/85">{p.tagline}</p>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-[15px] font-semibold leading-6 text-[#0b1b3f]">{p.quote}</p>
                <p className="mt-3 text-[15px] leading-7 text-slate-600">{p.text}</p>
                <ul className="mt-5 space-y-2.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2.5 text-sm leading-6 text-slate-700">
                      <Check size={16} className="mt-1 shrink-0 text-sky-600" aria-hidden="true" /> {f}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">{p.footnote}</p>
                <a href={p.href} target="_blank" rel="noopener noreferrer" className={`mt-5 inline-flex items-center gap-1.5 self-start rounded-lg text-sm font-bold text-sky-700 hover:text-sky-900 ${focusRing}`}>
                  {p.cta} <ArrowUpRight size={16} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
