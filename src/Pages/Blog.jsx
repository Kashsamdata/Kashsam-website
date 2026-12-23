import { useMemo, useState } from 'react'
import { ArrowRight, CalendarDays, Clock3, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { blogPosts } from '../data/blogPosts'
import BlogNav from '../Componets/BlogNav'

// Blog typography: Barlow for headings and labels, Roboto for body text.
const heading = 'font-blog-heading'
const body = 'font-blog'

export function PostImage({ post, className = '' }) {
  if (post.image) {
    // Images vary from wide banners to near-square and many contain text, so show the
    // whole image over a blurred copy of itself instead of cropping it.
    return (
      <div className="relative h-full w-full overflow-hidden bg-slate-100">
        <img src={post.image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-xl" />
        <img src={post.image} alt="" loading="lazy" className={`relative h-full w-full object-contain ${className}`} />
      </div>
    )
  }
  return (
    <div className={`flex h-full w-full items-center justify-center bg-linear-to-br from-blue-600 to-blue-950 ${className}`}>
      <Sparkles className="text-white/70" size={36} />
    </div>
  )
}

export function PostMeta({ post, className = '' }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-gray-500 ${body} ${className}`}>
      <span className="inline-flex items-center gap-1.5"><CalendarDays size={13} />{post.date}</span>
      <span className="inline-flex items-center gap-1.5"><Clock3 size={13} />{post.readTime}</span>
    </div>
  )
}

function Blog() {
  const categories = useMemo(
    () => ['All', ...new Set(blogPosts.flatMap((post) => post.categories))],
    []
  )
  const [active, setActive] = useState('All')

  const [featured, ...rest] = blogPosts
  const filtered = active === 'All' ? rest : blogPosts.filter((post) => post.categories.includes(active))

  return (
    <div className={`overflow-hidden bg-white text-gray-900 selection:bg-blue-600 selection:text-white ${body}`}>
      <section className="relative overflow-hidden bg-linear-to-b from-slate-50 via-white to-white pb-16 pt-20 lg:pt-28">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/4 top-10 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />
          <div className="absolute right-10 top-0 h-80 w-80 rounded-full bg-indigo-200/20 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className={`mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold uppercase tracking-[0.07em] text-blue-800 ${heading}`}>
              <Sparkles size={13} /> Insights & ideas
            </div>
            <h1 className={`text-4xl font-bold leading-[1.1] tracking-tight text-gray-950 sm:text-5xl lg:text-6xl ${heading}`}>
              Fresh thinking for smarter business decisions.
            </h1>
            <p className="mt-5 text-lg leading-[1.75] text-gray-600">
              Explore practical perspectives on data strategy, digital transformation, analytics, AI, and content management from the KashSam team.
            </p>
          </div>
        </div>
      </section>

      <BlogNav />

      <section className="mx-auto max-w-7xl px-4 pb-24 pt-12 sm:px-6 lg:px-8">
        {/* Featured: the latest article */}
        {active === 'All' && (
          <Link
            to={`/blog/${featured.slug}`}
            className="group mb-14 grid overflow-hidden rounded-3xl border border-blue-100 bg-blue-50/70 transition hover:border-blue-300 hover:shadow-xl hover:shadow-blue-100 lg:grid-cols-[1.1fr_1fr]"
          >
            <div className="h-64 overflow-hidden sm:h-80 lg:h-full lg:min-h-90">
              <PostImage post={featured} className="transition duration-700 group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10">
              <p className={`text-sm font-semibold uppercase tracking-[0.07em] text-blue-700 ${heading}`}>Featured insight · {featured.categories[0]}</p>
              <h2 className={`mt-3 text-3xl font-bold leading-tight text-gray-950 sm:text-4xl ${heading}`}>{featured.title}</h2>
              <p className="mt-4 leading-[1.75] text-gray-600">{featured.excerpt}</p>
              <PostMeta post={featured} className="mt-5" />
              <span className={`mt-7 inline-flex items-center gap-2 self-start rounded-xl bg-blue-600 px-5 py-3 text-base font-semibold text-white shadow-lg shadow-blue-600/20 transition group-hover:bg-blue-700 ${heading}`}>
                Read article <ArrowRight size={16} />
              </span>
            </div>
          </Link>
        )}

        {/* Category filter */}
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <h2 className={`shrink-0 whitespace-nowrap text-3xl font-bold text-gray-950 ${heading}`}>{active === 'All' ? 'All articles' : active}</h2>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActive(category)}
                aria-pressed={active === category}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${heading} ${
                  active === category
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-blue-300 hover:text-blue-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-100"
            >
              <div className="relative h-52 overflow-hidden border-b border-gray-100">
                <PostImage post={post} className="transition duration-700 group-hover:scale-105" />
                <span className={`absolute left-4 top-4 rounded-full border border-blue-200 bg-white/95 px-3 py-1 text-xs font-semibold uppercase tracking-[0.07em] text-blue-700 ${heading}`}>
                  {post.categories[0]}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <PostMeta post={post} className="mb-4" />
                <h3 className={`text-2xl font-semibold leading-snug text-gray-950 transition group-hover:text-blue-700 ${heading}`}>{post.title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-[1.75] text-gray-600">{post.excerpt}</p>
                <span className={`mt-6 inline-flex items-center gap-2 text-base font-semibold text-blue-700 transition group-hover:text-blue-900 ${heading}`}>
                  Read more <ArrowRight size={15} className="transition group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Blog
