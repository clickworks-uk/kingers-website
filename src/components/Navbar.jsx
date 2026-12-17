import { useEffect, useState } from 'react'
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react'
import Logo from './Logo'
import { InstagramMark } from './SocialIcons'
import { navLinks, business } from '../data/content'
import { useScrolled } from '../hooks/useScrolled'

export default function Navbar() {
  const scrolled = useScrolled(24)
  const [open, setOpen] = useState(false)

  // Lock the page behind the overlay, and let Escape close it.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out ${
          scrolled && !open
            ? 'border-b border-white/10 bg-ink/95 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav
          aria-label="Primary"
          className={`mx-auto grid max-w-[1800px] grid-cols-[1fr_auto_1fr] items-center px-5 transition-all duration-500 sm:px-8 ${
            scrolled ? 'py-4' : 'py-5 lg:py-7'
          }`}
        >
          {/* Left — menu */}
          <div className="flex justify-start">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="site-menu"
              className="group flex items-center gap-3.5 py-2 text-white transition-colors duration-300 hover:text-crimson"
            >
              {open ? (
                <X className="size-6" strokeWidth={1.5} />
              ) : (
                <Menu className="size-6" strokeWidth={1.5} />
              )}
              <span className="label hidden sm:block">
                {open ? 'Close' : 'Menu'}
              </span>
            </button>
          </div>

          {/* Centre — wordmark */}
          <a
            href="#top"
            aria-label="Kingers W126 — home"
            onClick={() => setOpen(false)}
            className="justify-self-center transition-opacity duration-300 hover:opacity-70"
          >
            <Logo
              className={`transition-all duration-500 ${
                scrolled ? 'h-7 sm:h-8' : 'h-8 sm:h-10'
              }`}
            />
          </a>

          {/* Right — the two things that actually reach them */}
          <div className="flex items-center justify-end gap-5 sm:gap-7">
            <a
              href={business.instagramHref}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`Instagram — ${business.instagram}`}
              className="text-white transition-colors duration-300 hover:text-crimson"
            >
              <InstagramMark className="size-5" />
            </a>
            <a
              href={business.phoneHref}
              className="label flex items-center gap-2.5 text-white transition-colors duration-300 hover:text-crimson"
              aria-label={`Call ${business.phoneDisplay}`}
            >
              <Phone className="size-5 lg:size-4" strokeWidth={1.75} />
              <span className="hidden lg:block">{business.phoneDisplay}</span>
            </a>
          </div>
        </nav>
      </header>

      {/* Full-screen menu */}
      <div
        id="site-menu"
        aria-hidden={!open}
        className={`fixed inset-0 z-40 bg-ink transition-all duration-500 ease-out ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="flex h-full flex-col justify-between px-5 pb-10 pt-28 sm:px-8 sm:pb-12 sm:pt-32">
          <ul className="mx-auto w-full max-w-[1800px] border-t border-white/10">
            {navLinks.map((link, i) => (
              <li key={link.href} className="border-b border-white/10">
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  style={{ transitionDelay: open ? `${120 + i * 55}ms` : '0ms' }}
                  className={`group flex items-baseline gap-5 py-4 transition-all duration-500 ease-out sm:gap-8 sm:py-6 ${
                    open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                  }`}
                >
                  <span className="label w-6 text-white/30">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="display text-[clamp(1.5rem,5vw,3.5rem)] text-white transition-colors duration-300 group-hover:text-crimson">
                    {link.label}
                  </span>
                  <ArrowUpRight
                    className="ml-auto size-5 self-center text-white/25 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-crimson"
                    strokeWidth={1.5}
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="mx-auto flex w-full max-w-[1800px] flex-col gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="label text-white/40">Call the Workshop</p>
              <a
                href={business.phoneHref}
                className="display mt-3 block text-[clamp(1.1rem,2.6vw,1.75rem)] text-white transition-colors duration-300 hover:text-crimson"
              >
                {business.phoneDisplay}
              </a>
            </div>
            <div className="flex flex-col gap-2 sm:items-end">
              <a
                href={business.instagramHref}
                target="_blank"
                rel="noreferrer noopener"
                className="label flex items-center gap-2.5 text-silver transition-colors duration-300 hover:text-crimson"
              >
                <InstagramMark className="size-4" />
                {business.instagram}
              </a>
              <p className="label text-white/40">
                {business.city} — by arrangement
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
