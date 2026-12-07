export default function BrandMark({ size = 16, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="currentColor" strokeWidth="10" strokeLinecap="round">
        <path d="M50 10v80" />
        <path d="M14.3 30l71.4 40" />
        <path d="M14.3 70l71.4-40" />
      </g>
      <circle cx="50" cy="50" r="9" fill="var(--bg)" />
    </svg>
  )
}
