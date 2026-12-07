import { ArrowDown, ArrowUpRight, Globe2 } from 'lucide-react'
import { whatsappUrl } from '../data/site'

const capabilities = [
  'Web development',
  'Web applications',
  'Automation & integration',
  'Technical solutions',
]

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__glow" aria-hidden="true" />

      <div className="container">
        <div className="hero__inner">
          <div className="hero__content">
            <div className="hero__status" data-reveal>
              <span className="eyebrow">Independent digital studio</span>
              <span className="availability">
                <span className="dot" aria-hidden="true" />
                Available for projects
              </span>
            </div>

            <h1
              id="hero-title"
              className="hero__title"
              data-reveal
              style={{ '--reveal-delay': '60ms' }}
            >
              <span className="hero__line">We build digital</span>{' '}
              <span className="hero__line">
                things that <span className="accent">matter.</span>
              </span>
            </h1>

            <p
              className="hero__text"
              data-reveal
              style={{ '--reveal-delay': '120ms' }}
            >
              Thoughtful websites, custom software and digital experiences for
              businesses ready to move forward.
            </p>

            <div
              className="hero__actions"
              data-reveal
              style={{ '--reveal-delay': '180ms' }}
            >
              <a
                className="btn btn--accent"
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                Start a Project
                <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a className="btn btn--outline" href="#work">
                Explore Our Work
                <ArrowDown size={17} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>

            <p
              className="hero__location"
              data-reveal
              style={{ '--reveal-delay': '240ms' }}
            >
              <Globe2 size={14} strokeWidth={1.5} aria-hidden="true" />
              Based in India · Working everywhere
            </p>
          </div>

          <div
            className="hero__visual"
            data-reveal
            style={{ '--reveal-delay': '160ms' }}
          >
            <div className="hero-figure">
              <div className="hero-figure__grid" aria-hidden="true" />
              <span className="fig-corner fig-corner--tl" aria-hidden="true">
                +
              </span>
              <span className="fig-corner fig-corner--tr" aria-hidden="true">
                +
              </span>
              <span className="fig-corner fig-corner--bl" aria-hidden="true">
                +
              </span>
              <span className="fig-corner fig-corner--br" aria-hidden="true">
                +
              </span>

              <div className="hero-figure__ring" aria-hidden="true" />
              <div
                className="hero-figure__ring hero-figure__ring--inner"
                aria-hidden="true"
              />

              <svg
                className="hero-figure__mark"
                viewBox="0 0 200 200"
                aria-hidden="true"
                focusable="false"
              >
                <g
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                >
                  <path d="M100 18v164" />
                  <path d="M29 59l142 82" />
                  <path d="M29 141l142-82" />
                </g>
                <circle
                  cx="100"
                  cy="100"
                  r="15"
                  fill="var(--bg)"
                  stroke="currentColor"
                  strokeWidth="2.5"
                />
              </svg>

              <span className="fig-label fig-label--tl">Fig. 01 — Signal</span>
              <span className="fig-label fig-label--tr">Yuzuu® / 2026</span>
              <span className="fig-label fig-label--br">India / IN</span>

              <div className="hero-card">
                <div className="hero-card__top">
                  <span>Design / Build</span>
                  <span className="dot" aria-hidden="true" />
                </div>
                <p>Thoughtful digital experiences, built with intent.</p>
                <div className="hero-card__meter" aria-hidden="true">
                  <span />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-strip">
        <div className="container hero-strip__inner">
          {capabilities.map((capability, position) => (
            <div className="hero-strip__item" key={capability}>
              <span className="hero-strip__num">0{position + 1}</span>
              <span>{capability}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
