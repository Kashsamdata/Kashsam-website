import { useEffect } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { blogPosts } from '../data/blogPosts'
import { PostImage, PostMeta } from './Blog'

const heading = 'font-blog-heading'

function Block({ block }) {
  switch (block.type) {
    case 'h':
      return <h2 className={`mt-10 text-2xl font-semibold leading-tight text-gray-950 sm:text-[1.7rem] ${heading}`}>{block.text}</h2>
    case 'list': {
      const Tag = block.ordered ? 'ol' : 'ul'
      return (
        <Tag className={`my-5 space-y-2 pl-6 marker:text-blue-600 ${block.ordered ? 'list-decimal' : 'list-disc'}`}>
          {block.items.map((item) => <li key={item} className="pl-1">{item}</li>)}
        </Tag>
      )
    }
    case 'quote':
      return <blockquote className="my-6 border-l-4 border-blue-600 bg-blue-50/70 px-5 py-4 italic text-gray-700">{block.text}</blockquote>
    case 'img':
      return <img src={block.src} alt={block.alt} loading="lazy" className="my-8 w-full rounded-2xl border border-gray-100" />
    case 'link':
      return (
        <a href={block.href} target="_blank" rel="noopener noreferrer" className={`mt-6 inline-flex items-center gap-2 text-base font-semibold text-blue-700 hover:text-blue-900 ${heading}`}>
          {block.text} <ArrowUpRight size={16} />
        </a>
      )
    default:
      return <p className="my-5">{block.text}</p>
  }
}

export default function BlogPost() {
  const { slug } = useParams()
  const index = blogPosts.findIndex((post) => post.slug === slug)
  const post = blogPosts[index]

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!post) {
    return (
      <div className="font-blog mx-auto max-w-3xl px-4 py-32 text-center">
        <h1 className={`text-4xl font-bold text-gray-950 ${heading}`}>Article not found</h1>
        <p className="mt-4 text-gray-600">This article may have moved.</p>
        <Link to="/blog" className={`mt-8 inline-flex items-center gap-2 font-semibold text-blue-700 ${heading}`}><ArrowLeft size={16} /> Back to the blog</Link>
      </div>
    )
  }

  // The cover image is shown at the top, so skip it if it also opens the article body.
  const blocks = post.body.filter((block, i) => !(i === 0 && block.type === 'img' && block.src === post.image))
  const related = blogPosts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => b.categories.filter((c) => post.categories.includes(c)).length - a.categories.filter((c) => post.categories.includes(c)).length)
    .slice(0, 3)
  const next = blogPosts[(index + 1) % blogPosts.length]

  return (
    <div className="font-blog bg-white text-gray-900 selection:bg-blue-600 selection:text-white">
      <header className="bg-linear-to-b from-slate-50 to-white pb-10 pt-10 lg:pt-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <nav className="mb-8 flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-blue-700">Home</Link>
            <ChevronRight size={13} />
            <Link to="/blog" className="hover:text-blue-700">Blog</Link>
          </nav>
          <div className="flex flex-wrap gap-2">
            {post.categories.map((category) => (
              <span key={category} className={`rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.07em] text-blue-700 ${heading}`}>{category}</span>
            ))}
          </div>
          <h1 className={`mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-gray-950 sm:text-5xl ${heading}`}>{post.title}</h1>
          <PostMeta post={post} className="mt-5 text-sm" />
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="h-64 overflow-hidden rounded-3xl border border-gray-100 bg-slate-50 sm:h-104">
          <PostImage post={post} />
        </div>
      </div>

      <article className="mx-auto max-w-3xl px-4 py-12 text-[17px] leading-[1.75] text-[#384254] sm:px-6">
        {blocks.map((block, i) => <Block key={i} block={block} />)}

        <div className="mt-14 flex flex-col gap-4 border-t border-gray-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <Link to="/blog" className={`inline-flex items-center gap-2 text-base font-semibold text-gray-700 hover:text-blue-700 ${heading}`}><ArrowLeft size={16} /> All articles</Link>
          <Link to={`/blog/${next.slug}`} className={`inline-flex items-center gap-2 text-right text-base font-semibold text-blue-700 hover:text-blue-900 ${heading}`}>
            Next: {next.title} <ArrowRight size={16} className="shrink-0" />
          </Link>
        </div>
      </article>

      <section className="border-t border-gray-100 bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className={`mb-8 text-3xl font-bold text-gray-950 ${heading}`}>Related articles</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <Link key={item.slug} to={`/blog/${item.slug}`} className="group flex flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-100">
                <div className="h-44 overflow-hidden"><PostImage post={item} className="transition duration-700 group-hover:scale-105" /></div>
                <div className="p-6">
                  <p className={`text-xs font-semibold uppercase tracking-[0.07em] text-blue-700 ${heading}`}>{item.categories[0]}</p>
                  <h3 className={`mt-2 text-xl font-semibold leading-snug text-gray-950 group-hover:text-blue-700 ${heading}`}>{item.title}</h3>
                  <PostMeta post={item} className="mt-3" />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-14 flex flex-col gap-5 rounded-3xl bg-blue-600 p-8 text-white sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <h2 className={`text-2xl font-bold text-white sm:text-3xl ${heading}`}>Have a data challenge worth solving?</h2>
              <p className="mt-2 text-blue-50">Talk to our team about data, analytics, AI and automation.</p>
            </div>
            <Link to="/contact" className={`inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-white px-6 py-3 text-base font-semibold text-blue-700 transition hover:bg-blue-50 sm:self-center ${heading}`}>
              Talk to an expert <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
