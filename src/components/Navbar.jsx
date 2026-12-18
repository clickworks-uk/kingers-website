import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import { InstagramMark, YoutubeMark, FacebookMark } from './SocialIcons'
import { navLinks, business } from '../data/content'
import { useScrolled } from '../hooks/useScrolled'

export default function Navbar() {
  const scrolled = useScrolled(24)
  const [open, setOpen] = useState(false)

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
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out ${
        scrolled || open
          ? 'border-b border-steel/70 bg-ink/95 backdrop-blur-md'
          : 'border-b border-transparent bg-ink/40 backdrop-blur-sm'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-[1600px] items-center justify-between gap-6 px-5 py-3.5 sm:px-8"
      >
        <a
          href="#top"
          aria-label={`${business.name} — home`}
          className="shrink-0 transition-opacity duration-300 hover:opacity-80"
        >
          <Logo className="h-9 sm:h-11" />
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 lg:flex xl:gap-9">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group relative block py-1 font-sans text-[13px] text-silver transition-colors duration-300 hover:text-white"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-azure-bright transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4 sm:gap-5">
          <div className="hidden items-center gap-4 md:flex">
            {[
              { Icon: FacebookMark, label: 'Facebook', href: business.clubInstagramHref },
              { Icon: InstagramMark, label: 'Instagram', href: business.instagramHref },
              { Icon: YoutubeMark, label: 'YouTube', href: business.clubInstagramHref },
            ].map(({ Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={label}
                className="text-silver transition-colors duration-300 hover:text-azure-bright"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>

          <a href="#contact" className="btn-solid hidden px-6 py-2.5 sm:inline-flex">
            Join The Club
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex size-10 items-center justify-center text-white transition-colors duration-300 hover:text-azure-bright lg:hidden"
          >
            {open ? <X className="size-6" strokeWidth={1.5} /> : <Menu className="size-6" strokeWidth={1.5} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="site-menu"
        aria-hidden={!open}
        className={`overflow-hidden border-t border-steel/70 bg-ink transition-[max-height,opacity,visibility] duration-500 ease-out lg:hidden ${
          open ? 'visible max-h-[80vh] opacity-100' : 'invisible max-h-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col px-5 py-2 sm:px-8">
          {navLinks.map((link) => (
            <li key={link.href} className="border-b border-steel/50 last:border-0">
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                tabIndex={open ? 0 : -1}
                className="block py-4 font-sans text-sm text-white transition-colors duration-300 hover:text-azure-bright"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="px-5 pb-7 pt-4 sm:px-8">
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            tabIndex={open ? 0 : -1}
            className="btn-solid w-full"
          >
            Join The Club
          </a>
        </div>
      </div>
    </header>
  )
}
