import Link from 'next/link'

const links = [
  { href: '/services', label: 'Services' },
  { href: '/case-studies', label: 'Case Studies' },
  { href: '/team', label: 'Team' },
  { href: '/testimonials', label: 'Testimonials' },
  { href: '/contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-lg font-bold text-white">My Company</p>
          <p className="mt-1 text-sm text-slate-400">Professional services built around your goals.</p>
        </div>
        <nav className="flex flex-wrap gap-6">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-slate-800 px-6 py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} My Company. All rights reserved.
      </div>
    </footer>
  )
}