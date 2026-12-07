import SectionLabel from './SectionLabel'
import BrandMark from './BrandMark'

const principles = [
  {
    title: 'Clarity',
    text: 'Understand the problem before writing the code.',
  },
  {
    title: 'Craft',
    text: 'The details are part of the product, not an afterthought.',
  },
  {
    title: 'Honesty',
    text: 'Clear scope, realistic timelines and no surprises.',
  },
  {
    title: 'Direct',
    text: 'You work with the person building the work.',
  },
]

export default function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="about__grid">
          <div className="about__left" data-reveal>
            <SectionLabel index="04">About the studio</SectionLabel>
            <h2 className="section-title about__title" id="about-title">
              Small studio.{' '}
              <br />
              Thoughtful work.
            </h2>
            <BrandMark className="about__mark" size={52} />
          </div>

          <div className="about__right" data-reveal style={{ '--reveal-delay': '90ms' }}>
            <p className="about__lead">
              Yuzuu Studio is an independent digital development studio focused
              on building practical, well-crafted digital experiences.
            </p>
            <div className="about__copy">
              <p>
                We believe good software should solve real problems, look
                considered and be accessible to the people who need it.
              </p>
              <p>
                From straightforward business websites to custom applications,
                we approach every project with curiosity, clarity and attention
                to detail.
              </p>
            </div>

            <div className="about__principles">
              {principles.map((principle) => (
                <div className="principle" key={principle.title}>
                  <h3>{principle.title}</h3>
                  <p>{principle.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
