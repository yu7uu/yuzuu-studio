import { Code2, LayoutDashboard, Workflow, Wrench } from 'lucide-react'
import SectionLabel from './SectionLabel'

const services = [
  {
    index: '01',
    icon: Code2,
    title: 'Web Development',
    description:
      'Fast, responsive websites that turn visitors into customers.',
    tags: [
      'Business websites',
      'Landing pages',
      'Portfolio websites',
      'Website redesigns',
    ],
  },
  {
    index: '02',
    icon: LayoutDashboard,
    title: 'Web Applications',
    description:
      'Custom digital products designed around the way your business works.',
    tags: [
      'Dashboards',
      'Full-stack applications',
      'E-commerce solutions',
      'Custom web platforms',
    ],
  },
  {
    index: '03',
    icon: Workflow,
    title: 'Automation & Integration',
    description:
      'Connect your tools, eliminate repetitive tasks and simplify workflows.',
    tags: [
      'API integrations',
      'Workflow automation',
      'Business process automation',
      'Custom tools',
    ],
  },
  {
    index: '04',
    icon: Wrench,
    title: 'Technical Solutions',
    description:
      'Practical engineering support to fix, improve and scale existing products.',
    tags: [
      'Debugging',
      'Performance optimization',
      'Deployment assistance',
      'Technical consultation',
    ],
  },
]

export default function Services() {
  return (
    <section className="section services" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head">
          <div>
            <SectionLabel index="01">What we do</SectionLabel>
            <h2 className="section-title" id="services-title">
              Good ideas deserve good execution.
            </h2>
          </div>
          <p className="section-intro">
            A focused set of services for businesses that need clarity, speed
            and a finished result — not another unfinished experiment.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, position) => {
            const Icon = service.icon

            return (
              <article
                className="service"
                key={service.index}
                data-reveal
                style={{ '--reveal-delay': `${position * 70}ms` }}
              >
                <div className="service__top">
                  <span className="service__num">{service.index}</span>
                  <span className="service__icon">
                    <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                </div>

                <h3 className="service__title">{service.title}</h3>
                <p className="service__desc">{service.description}</p>

                <ul className="service__tags">
                  {service.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
