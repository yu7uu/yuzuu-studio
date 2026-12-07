import SectionLabel from './SectionLabel'

const stages = [
  {
    index: '01',
    phase: 'Brief & scope',
    title: 'Discover',
    description: 'We understand your business, goals and requirements.',
  },
  {
    index: '02',
    phase: 'Structure & direction',
    title: 'Design',
    description: 'We plan the experience and define the right solution.',
  },
  {
    index: '03',
    phase: 'Build & refine',
    title: 'Develop',
    description: 'We build, test and refine your product.',
  },
  {
    index: '04',
    phase: 'Launch & handover',
    title: 'Deliver',
    description: 'We launch and help you get started.',
  },
]

export default function Approach() {
  return (
    <section
      className="section approach"
      id="approach"
      aria-labelledby="approach-title"
    >
      <div className="container">
        <div className="section-head">
          <div>
            <SectionLabel index="03">How we work</SectionLabel>
            <h2 className="section-title" id="approach-title">
              Simple process. Serious execution.
            </h2>
          </div>
          <p className="section-intro">
            Four clear stages, one point of contact and no mystery about what
            happens next. You will always know where the project stands.
          </p>
        </div>

        <div className="process">
          {stages.map((stage, position) => (
            <div
              className="process__step"
              key={stage.index}
              data-reveal
              style={{ '--reveal-delay': `${position * 80}ms` }}
            >
              <div className="process__marker">{stage.index}</div>
              <div className="process__body">
                <span className="process__tag">{stage.phase}</span>
                <h3>{stage.title}</h3>
                <p>{stage.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
