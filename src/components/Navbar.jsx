import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import BrandMark from './BrandMark'
import { EMAIL, whatsappUrl } from '../data/site'

const links = [
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Work', href: '#work', id: 'work' },
  { label: 'Approach', href: '#approach', id: 'approach' },
  { label: 'Contact', href: '#contact', id: 'contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const toggleRef = useRef(null)
  const menuRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter(Boolean)

    if (!sections.length || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: [0, 0.25, 0.6] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const main = document.getElementById('main')
    const footer = document.querySelector('.footer')
    main?.setAttribute('inert', '')
    footer?.setAttribute('inert', '')

    const focusTimer = window.setTimeout(() => {
      const firstLink = menuRef.current?.querySelector('a')
      firstLink?.focus()
    }, 60)

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }

    const onResize = () => {
      if (window.innerWidth > 900) setOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)

    return () => {
      document.body.style.overflow = previousOverflow
      main?.removeAttribute('inert')
      footer?.removeAttribute('inert')
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const closeMenu = () => setOpen(false)

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav__inner container">
        <a className="brand" href="#top" aria-label="Yuzuu Studio — home">
          <BrandMark className="brand__mark" size={16} />
          <span className="brand__word">
            YUZUU<span className="brand__reg">®</span>
          </span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.id}
              className={`nav__link ${active === link.id ? 'is-active' : ''}`}
              href={link.href}
              aria-current={active === link.id ? 'location' : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <a
            className="btn btn--accent btn--sm nav__cta"
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
          >
            Let&apos;s Talk
            <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X size={20} strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu size={20} strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={menuRef}
        className={`mobile-menu ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
        inert={!open ? true : undefined}
      >
        <nav className="mobile-menu__links" aria-label="Mobile">
          {links.map((link, position) => (
            <a
              key={link.id}
              className="mobile-menu__link"
              href={link.href}
              onClick={closeMenu}
            >
              <span>{link.label}</span>
              <span className="mobile-menu__meta">
                0{position + 1}
                <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
              </span>
            </a>
          ))}
        </nav>

        <div>
          <a
            className="btn btn--accent mobile-menu__cta"
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            Start a conversation
            <ArrowUpRight size={17} strokeWidth={1.75} aria-hidden="true" />
          </a>
          <div className="mobile-menu__foot">
            <span className="availability">
              <span className="dot" aria-hidden="true" />
              Available for projects
            </span>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <span>Based in India · Working everywhere</span>
          </div>
        </div>
      </div>
    </header>
  )
}
