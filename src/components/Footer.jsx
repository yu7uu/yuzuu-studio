import { ArrowUp, Mail, MapPin, MessageCircle } from 'lucide-react'
import BrandMark from './BrandMark'
import { EMAIL, EMAIL_URL, whatsappUrl } from '../data/site'

const footerLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Approach', href: '#approach' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a className="brand" href="#top" aria-label="Yuzuu Studio — home">
              <BrandMark className="brand__mark" size={16} />
              <span className="brand__word">
                YUZUU<span className="brand__reg">®</span>
              </span>
            </a>
            <p>
              An independent digital studio building thoughtful websites,
              applications and the practical tools in between. Based in India,
              working everywhere.
            </p>
            <span className="availability">
              <span className="dot" aria-hidden="true" />
              Available for projects
            </span>
          </div>

          <div className="footer__col">
            <h3>Navigate</h3>
            <nav className="footer__links" aria-label="Footer">
              {footerLinks.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="footer__col">
            <h3>Get in touch</h3>
            <div className="footer__links footer__contact">
              <a href={EMAIL_URL}>
                <Mail size={14} strokeWidth={1.5} aria-hidden="true" />
                {EMAIL}
              </a>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={14} strokeWidth={1.5} aria-hidden="true" />
                WhatsApp
              </a>
            </div>
            <p className="footer__location">
              <MapPin size={13} strokeWidth={1.5} aria-hidden="true" />
              India · Working worldwide
            </p>
          </div>
        </div>

        <div className="footer__wordmark" aria-hidden="true">
          YUZUU<span>®</span>
        </div>

        <div className="footer__bottom">
          <span>© {year} Yuzuu Studio</span>
          <span>Independent digital studio · India</span>
          <a href="#top" className="footer__top-link">
            Back to top
            <ArrowUp size={13} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
