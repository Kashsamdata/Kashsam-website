import { NavLink } from 'react-router-dom'

// Blog sub-navigation, styled after the archive blog's design system:
// Barlow 600, 26px gap, 18px vertical padding, 1px #D5D9DF rule, 4px radius,
// no shadows; the site's blue replaces the archive's rust accent.
const links = [
  { to: '/blog', label: 'News & blogs', end: true },
  { to: '/blog/magazine-publication', label: 'Magazine publication' },
]

export default function BlogNav() {
  return (
    <nav aria-label="Blog sections" className="border-b border-[#D5D9DF] bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap gap-x-[26px] gap-y-2 px-4 sm:px-6 lg:px-8">
        {links.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `font-blog-heading relative -mb-px rounded-[4px] border-b-2 py-[18px] text-[16px] font-semibold leading-[1.2] transition-colors focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-blue-500 ${
                isActive
                  ? 'border-blue-700 text-blue-700'
                  : 'border-transparent text-[#182145] hover:border-[#D5D9DF] hover:text-blue-700 active:text-blue-900'
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
