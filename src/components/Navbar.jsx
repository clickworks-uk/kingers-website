import { useEffect, useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import Logo from './Logo'
import { navLinks } from '../data/content'
import { useScrolled } from '../hooks/useScrolled'

export default function Navbar() {
  const scrolled = useScrolled(24)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out ${
        scrolled || open
          ? 'border-b border-white/10 bg-ink/95 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary"
        className={`mx-auto flex max-w-[1800px] items-center justify-between px-6 transition-all duration-500 sm:px-10 ${
          scrolled ? 'py-4' : 'py-6 lg:py-8'
        }`}
      >
        {/* Wordmark */}
        <a
          href="#top"
          aria-label="Kingers W126 Club — home"
          className="transition-opacity duration-300 hover:opacity-70"
        >
          <Logo className={`transition-all duration-500 ${scrolled ? 'h-7 sm:h-8' : 'h-8 sm:h-10'}`} />
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-9 lg:flex xl:gap-12">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="label group relative block py-1 text-white/70 transition-colors duration-300 hover:text-white"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-crimson transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        {/* Right cluster */}
        <div className="flex items-center gap-3">
          <a href="#contact" className="btn-ghost hidden px-5 py-3 sm:inline-flex lg:px-6">
            Inquire
            <ArrowUpRight className="size-3.5" strokeWidth={1.75} />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex size-11 items-center justify-center text-white transition-colors duration-300 hover:text-crimson lg:hidden"
          >
            {open ? (
              <X className="size-6" strokeWidth={1.5} />
            ) : (
              <Menu className="size-6" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`overflow-hidden border-t border-white/10 bg-ink transition-[max-height,opacity,visibility] duration-500 ease-out lg:hidden ${
          open ? 'visible max-h-[80vh] opacity-100' : 'invisible max-h-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col px-6 py-2 sm:px-10">
          {navLinks.map((link) => (
            <li key={link.href} className="border-b border-white/5 last:border-0">
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-5 font-display text-sm font-bold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:text-crimson"
              >
                {link.label}
                <ArrowUpRight className="size-4 text-silver" strokeWidth={1.5} />
              </a>
            </li>
          ))}
        </ul>
        <div className="px-6 pb-8 pt-4 sm:px-10">
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="btn-solid w-full"
          >
            Inquire
          </a>
        </div>
      </div>
    </header>
  )
}
