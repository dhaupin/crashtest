/**
 * src/components/Feedback.jsx
 * Loading, progress, and empty states (theme layer R3).
 *
 * A busy region says so. Each primitive carries its own announcement - a
 * `role="status"`/`role="progressbar"` with a label - so a screen reader hears
 * the wait without the page having to remember. `check-feedback` refuses a
 * page that hand-rolls one of these classes instead of importing this file.
 *
 * They are plain and server-renderable: no state, no effects, no clock, so the
 * prerendered bytes and the hydrated DOM stay identical.
 */

export function Spinner({ label = 'Loading' }) {
  return <span className="spinner" role="status" aria-live="polite" aria-label={label} />
}

export function Skeleton({ lines = 3, label = 'Loading' }) {
  return (
    <div className="skeleton" role="status" aria-live="polite" aria-label={label}>
      {Array.from({ length: lines }, (_, i) => <span key={i} className="skeleton__line" />)}
    </div>
  )
}

export function Progress({ value, max = 100, label = 'Loading' }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100))
  return (
    <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-label={label}>
      <span className="progress__bar" style={{ width: `${pct}%` }} />
    </div>
  )
}

export function Empty({ title = 'Nothing here yet', children }) {
  return (
    <div className="empty" role="status">
      <p className="empty__title">{title}</p>
      {children ? <p className="empty__body">{children}</p> : null}
    </div>
  )
}
