export default function StarRating({ value, showNumber = true, size = 'md' }) {
  const v = typeof value === 'number' && !Number.isNaN(value) ? value : 0
  const full = Math.floor(v)
  const half = v - full >= 0.5
  const empty = 5 - full - (half ? 1 : 0)
  const sizeClass = size === 'sm' ? 'small' : size === 'lg' ? 'fs-5' : ''

  return (
    <div className={`d-inline-flex align-items-center gap-1 ${sizeClass}`} aria-label={`Rating ${v} out of 5`}>
      {Array.from({ length: full }).map((_, i) => (
        <i key={`f-${i}`} className="bi bi-star-fill text-warning" aria-hidden />
      ))}
      {half ? <i className="bi bi-star-half text-warning" aria-hidden /> : null}
      {Array.from({ length: empty }).map((_, i) => (
        <i key={`e-${i}`} className="bi bi-star text-warning" aria-hidden />
      ))}
      {showNumber ? <span className="ms-1 text-secondary small">{v.toFixed(1)}</span> : null}
    </div>
  )
}
