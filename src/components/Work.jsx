import { ArrowUpRight } from 'lucide-react'
import SectionLabel from './SectionLabel'
import ProjectVisual from './ProjectVisual'
import { projects } from '../data/projects'

export default function Work() {
  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="container">
        <div className="section-head">
          <div>
            <SectionLabel index="02">Selected projects</SectionLabel>
            <h2 className="section-title" id="work-title">
              A few things we&apos;ve been building.
            </h2>
          </div>
          <div className="work__aside">
            <p className="section-intro">
              Websites, applications and digital tools made to solve a real
              problem and hold up in the real world.
            </p>
            <p className="work__note">
              <span className="work__note-dot" aria-hidden="true" />
              A selection of live builds — including our own studio site and
              independent concept projects.
            </p>
          </div>
        </div>

        <div className="work-grid">
          {projects.map((project, position) => (
            <article
              className="project"
              key={project.id}
              data-reveal
              style={{ '--reveal-delay': `${position * 90}ms` }}
            >
              <a
                className="project__visual"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} live project in a new tab`}
              >
                {project.image ? (
                  <img
                    className="project__image"
                    src={project.image}
                    srcSet={`${project.image.replace('.jpg', '-1200.jpg')} 1200w, ${project.image} 2400w`}
                    sizes={
                      position === 0
                        ? '(max-width: 760px) 92vw, 1144px'
                        : '(max-width: 760px) 92vw, 46vw'
                    }
                    alt={project.alt}
                    width="2400"
                    height="1500"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div className="project__mock" aria-hidden="true">
                    <ProjectVisual variant={project.visual} />
                  </div>
                )}
                <span className="project__badge">
                  <span aria-hidden="true" />
                  {project.label}
                </span>
                <span className="project__fig" aria-hidden="true">
                  Fig. {project.index}
                </span>
                <span className="project__view" aria-hidden="true">
                  View live
                  <ArrowUpRight size={13} strokeWidth={1.75} />
                </span>
              </a>

              <div className="project__meta">
                <div className="project__heading">
                  <span className="project__index">{project.index}</span>
                  <h3>{project.title}</h3>
                </div>
                <span className="project__category">{project.category}</span>
                <p className="project__desc">{project.description}</p>
                <ul
                  className="project__tags"
                  aria-label={`Technologies used for ${project.title}`}
                >
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <a
                  className="btn btn--outline btn--sm project__link"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Live Project
                  <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span className="sr-only">
                    : {project.title} (opens in a new tab)
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
