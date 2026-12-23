import { useEffect, useRef, useState } from "react";
import { experience } from "./aboutContent";
import { teamDepartments } from "../../data/team";
import SectionHeading, { container } from "./SectionHeading";

const members = teamDepartments.flatMap((d) => d.members);
const memberOf = (name) => members.find((m) => m.name === name);

// Counts up once when scrolled into view; shows the final number straight away if motion is reduced.
function CountUp({ value, from, suffix }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    setShown(from);
    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / 1400);
        const eased = 1 - Math.pow(1 - t, 3);
        setShown(Math.round(from + (value - from) * eased));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, from]);

  return <span ref={ref}>{shown}{suffix}</span>;
}

export default function Experience() {
  return (
    <section aria-labelledby="about-experience" className="bg-[#f4f9fd] py-16 sm:py-20">
      <div className={container}>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-end lg:gap-16">
          <SectionHeading id="about-experience" label={experience.label} heading={experience.heading} />
          <div className="space-y-3 text-base leading-8 text-slate-600">
            {experience.history.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>

        <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-sky-200 sm:grid-cols-3">
          {experience.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse bg-white px-6 py-8 text-center sm:px-8">
              <dt className="mt-2 text-sm font-semibold uppercase tracking-[0.12em] text-slate-500">{stat.label}</dt>
              <dd className="text-5xl font-extrabold tracking-tight text-sky-700 sm:text-6xl">
                <CountUp {...stat} />
              </dd>
            </div>
          ))}
        </dl>

        <h3 className="mt-14 text-sm font-bold uppercase tracking-[0.16em] text-[#0b1b3f]">The founding professionals</h3>
        <ul className="mt-6 grid gap-6 lg:grid-cols-3">
          {experience.founders.map(({ names, years, bio }) => (
            <li key={names.join()} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-3">
                  {names.map((name) => {
                    const m = memberOf(name);
                    return m?.photo
                      ? <img key={name} src={m.photo} alt={name} loading="lazy" className="h-16 w-16 rounded-full border-2 border-white object-cover object-top ring-1 ring-sky-100" />
                      : <span key={name} className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white bg-sky-700 text-lg font-bold text-white">{name.split(" ").map((n) => n[0]).join("").slice(0, 2)}</span>;
                  })}
                </div>
                <span className="ml-auto rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-sky-800">{years}</span>
              </div>
              <p className="mt-5 text-lg font-bold leading-snug text-[#0b1b3f]">{names.join(" & ")}</p>
              <p className="text-sm font-medium text-sky-700">{names.map((n) => memberOf(n)?.role).filter(Boolean).join(" · ")}</p>
              <p className="mt-4 text-[15px] leading-7 text-slate-600">{bio}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
