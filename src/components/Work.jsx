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
              Selected work is being documented. The previews below are
              placeholders, not client case studies yet.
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
              <div className="project__visual">
                <div className="project__mock" aria-hidden="true">
                  <ProjectVisual variant={project.visual} />
                </div>
                <span className="project__badge">
                  <span aria-hidden="true" />
                  {project.status}
                </span>
                <span className="project__fig" aria-hidden="true">
                  Fig. {project.index}
                </span>
              </div>

              <div className="project__meta">
                <div className="project__heading">
                  <span className="project__index">{project.index}</span>
                  <h3>{project.title}</h3>
                </div>
                <span className="project__category">{project.category}</span>
                <p className="project__desc">{project.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
