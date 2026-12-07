const bars = [32, 48, 38, 62, 45, 72, 54, 86, 64, 78, 100, 70]

function DashboardVisual() {
  return (
    <div className="mock">
      <div className="mock-window dash">
        <aside className="dash__side">
          <span className="dash__logo" />
          <span className="dash__nav dash__nav--active" />
          <span className="dash__nav" style={{ width: '72%' }} />
          <span className="dash__nav" style={{ width: '84%' }} />
          <span className="dash__nav" style={{ width: '60%' }} />
          <span className="dash__nav" style={{ width: '76%' }} />
          <span className="dash__side-foot" />
        </aside>

        <div className="dash__main">
          <div className="dash__head">
            <span className="dash__heading" />
            <span className="dash__action" />
          </div>

          <div className="dash__stats">
            {[0, 1, 2].map((item) => (
              <div className="dash__stat" key={item}>
                <span className="line line--xs" style={{ width: '52%' }} />
                <span
                  className={`line line--md ${item === 1 ? 'line--accent' : ''}`}
                  style={{ width: item === 1 ? '58%' : '68%' }}
                />
                <span className="line line--xs" style={{ width: '38%' }} />
              </div>
            ))}
          </div>

          <div className="dash__chart">
            {bars.map((height, index) => (
              <span
                className={`dash__bar ${index === 9 ? 'dash__bar--accent' : ''}`}
                key={`${height}-${index}`}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>

          <div className="dash__rows">
            <span className="line line--xs" style={{ width: '100%' }} />
            <span className="line line--xs" style={{ width: '86%' }} />
            <span className="line line--xs" style={{ width: '64%' }} />
          </div>
        </div>
      </div>
    </div>
  )
}

function AutomationVisual() {
  return (
    <div className="mock">
      <div className="mock-window flow">
        <svg
          className="flow__lines"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path className="flow__path" d="M18 26 C33 26 30 48 40 48" />
          <path className="flow__path" d="M62 48 C74 48 68 26 82 26" />
          <path className="flow__path" d="M62 48 C70 48 64 70 72 70" />
        </svg>

        <div className="flow__node flow__node--a">
          <span className="flow__node-top">
            <i />
            Input
          </span>
          <span className="line line--xs" style={{ width: '82%' }} />
          <span className="line line--xs" style={{ width: '54%' }} />
        </div>

        <div className="flow__node flow__node--b flow__node--active">
          <span className="flow__node-top">
            <i />
            Logic
          </span>
          <span className="line line--xs" style={{ width: '68%' }} />
          <span className="line line--accent" style={{ width: '46%' }} />
        </div>

        <div className="flow__node flow__node--c">
          <span className="flow__node-top">
            <i />
            Output
          </span>
          <span className="line line--xs" style={{ width: '76%' }} />
          <span className="line line--xs" style={{ width: '48%' }} />
        </div>

        <div className="flow__terminal">
          <span className="flow__term-line">
            <i>&gt;</i>
            run workflow
          </span>
          <span className="line line--xs" style={{ width: '62%' }} />
          <span className="line line--accent" style={{ width: '44%' }} />
        </div>
      </div>
    </div>
  )
}

function EditorialVisual() {
  return (
    <div className="mock">
      <div className="mock-window ed">
        <div className="ed__chrome">
          <i />
          <i />
          <i />
          <span className="ed__url" />
        </div>

        <div className="ed__body">
          <div className="ed__content">
            <span className="line line--xs" style={{ width: '34%' }} />
            <div className="ed__title">
              <span style={{ width: '92%' }} />
              <span style={{ width: '74%' }} />
              <span className="ed__title-accent" style={{ width: '46%' }} />
            </div>
            <div className="ed__text">
              <span />
              <span />
              <span className="ed__text-short" />
            </div>
            <div className="ed__bottom">
              <span className="ed__button" />
              <span className="line line--xs" style={{ width: '22%' }} />
            </div>
          </div>

          <div className="ed__art">
            <span className="ed__ring" />
            <span className="ed__core" />
            <span className="ed__cross ed__cross--h" />
            <span className="ed__cross ed__cross--v" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ProjectVisual({ variant }) {
  if (variant === 'automation') return <AutomationVisual />
  if (variant === 'editorial') return <EditorialVisual />
  return <DashboardVisual />
}
