// Shared section label + heading for the About Us page.
export const container = "mx-auto max-w-7xl px-5 sm:px-8 lg:px-10";
export const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500";

export default function SectionHeading({ id, label, heading, intro, light = false, align = "left", className = "" }) {
  const centred = align === "center";
  return (
    <div className={`${centred ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <p className={`flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] ${centred ? "justify-center" : ""} ${light ? "text-sky-300" : "text-sky-700"}`}>
        <span className={`h-px w-6 ${light ? "bg-sky-300" : "bg-sky-600"}`} aria-hidden="true" />
        {label}
      </p>
      <h2 id={id} className={`mt-4 text-3xl font-bold leading-[1.15] tracking-[-0.02em] sm:text-[2.5rem] ${light ? "text-white" : "text-[#0b1b3f]"}`}>
        {heading}
      </h2>
      {intro && <p className={`mt-4 text-base leading-7 sm:text-lg sm:leading-8 ${light ? "text-slate-300" : "text-slate-600"}`}>{intro}</p>}
    </div>
  );
}
