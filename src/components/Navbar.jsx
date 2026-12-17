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
              className={`group flex items-center gap-3.5 py-2 transition-colors duration-300 hover:text-crimson ${
                open ? 'text-ink' : 'text-white'
              }`}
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
            className={`justify-self-center transition-opacity duration-300 hover:opacity-70 ${
              open ? 'hidden lg:block' : 'block'
            }`}
          >
            <Logo
              className={`transition-all duration-500 ${
                scrolled ? 'h-7 sm:h-8' : 'h-8 sm:h-10'
              }`}
            />
          </a>

          {/* Right — the two things that actually reach them */}
          <div
            className={`items-center justify-end gap-5 sm:gap-7 ${
              open ? 'hidden lg:flex' : 'flex'
            }`}
          >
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

      {/* Scrim — the page stays visible behind the panel */}
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-30 bg-ink/60 transition-opacity duration-500 ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* Menu panel */}
      <div
        id="site-menu"
        aria-hidden={!open}
        className={`fixed inset-y-0 left-0 z-40 flex w-[min(88vw,26rem)] flex-col bg-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <nav aria-label="Menu" className="flex-1 overflow-y-auto px-8 pt-28 sm:px-10 sm:pt-32">
          <ul>
            {navLinks.map((link, i) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  tabIndex={open ? 0 : -1}
                  style={{ transitionDelay: open ? `${160 + i * 45}ms` : '0ms' }}
                  className={`group flex items-center justify-between py-3.5 font-display text-base font-black uppercase tracking-[0.12em] text-ink transition-all duration-500 ease-out hover:text-crimson sm:text-lg ${
                    open ? 'translate-x-0 opacity-100' : '-translate-x-3 opacity-0'
                  }`}
                >
                  {link.label}
                  <ArrowUpRight
                    className="size-4 text-ink/20 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-crimson"
                    strokeWidth={1.75}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Pinned to the foot of the panel */}
        <div className="border-t border-ink/10 px-8 py-8 sm:px-10">
          <p className="label text-ink/40">Call the Workshop</p>
          <a
            href={business.phoneHref}
            tabIndex={open ? 0 : -1}
            className="display mt-3 block text-lg text-ink transition-colors duration-300 hover:text-crimson sm:text-xl"
          >
            {business.phoneDisplay}
          </a>

          <div className="mt-6 flex items-center justify-between">
            <a
              href={business.instagramHref}
              target="_blank"
              rel="noreferrer noopener"
              tabIndex={open ? 0 : -1}
              className="label flex items-center gap-2.5 text-ink/60 transition-colors duration-300 hover:text-crimson"
            >
              <InstagramMark className="size-4" />
              {business.instagram}
            </a>
            <span className="label text-ink/40">{business.city}</span>
          </div>
        </div>
      </div>

    </>
  )
}
