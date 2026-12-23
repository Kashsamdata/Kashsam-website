import { ArrowUpRight, Award, Newspaper } from 'lucide-react'
import BlogNav from '../Componets/BlogNav'

const links = [
  {
    label: 'Read the KashSam interview',
    note: 'KashSam Data Solutions: transforming enterprises for the future via digitalisation and a data-driven decision culture',
    href: 'https://www.cioinsiderindia.com/vendor/kashsam-data-solutions-transforming-enterprises-for-the-future-via-digitalization-datadriven-decision-culture-cid-1723.html',
    icon: Newspaper,
  },
  {
    label: 'June 2023 magazine',
    note: 'CIO Insider India: Data Analytics Solutions Providers, June 2023',
    href: 'https://www.cioinsiderindia.com/magazine/data-analytics-solutions-providers-june-2023/',
    icon: Award,
  },
]

export default function MagazinePublication() {
  return (
    <div className="font-blog bg-white text-gray-900">
      <section className="bg-linear-to-b from-slate-50 to-white pb-12 pt-20 lg:pt-28">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="font-blog-heading text-sm font-semibold uppercase tracking-[0.07em] text-blue-700">Magazine publication</p>
          <h1 className="font-blog-heading mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-gray-950 sm:text-5xl">Recognition by CIO Insider</h1>
          <p className="mt-5 text-lg leading-[1.75] text-gray-600">
            KashSam Data Solutions was featured by CIO Insider India among data analytics solutions providers.
          </p>
        </div>
      </section>

      <BlogNav />

      <section className="mx-auto grid max-w-5xl gap-6 px-4 py-16 sm:px-6 md:grid-cols-2 lg:py-24">
        {links.map(({ label, note, href, icon: Icon }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col rounded-3xl border border-gray-200 bg-white p-7 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-100 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700"><Icon size={22} /></span>
            <h2 className="font-blog-heading mt-6 text-2xl font-semibold text-gray-950 group-hover:text-blue-700">{label}</h2>
            <p className="mt-3 flex-1 leading-[1.75] text-gray-600">{note}</p>
            <span className="font-blog-heading mt-6 inline-flex items-center gap-2 font-semibold text-blue-700">
              Open on cioinsiderindia.com <ArrowUpRight size={16} />
            </span>
          </a>
        ))}
      </section>
    </div>
  )
}
