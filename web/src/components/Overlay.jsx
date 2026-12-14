/**
 * src/components/Overlay.jsx
 * Dialog, Toast, Popover (theme layer R4).
 *
 * The rules these primitives exist to hold:
 *   - a modal is labelled and says it is modal (`role="dialog"`,
 *     `aria-modal="true"`, `aria-labelledby`), traps Tab, closes on Escape,
 *     locks the page scroll, and RETURNS focus to whatever opened it;
 *   - a toast is announced (`role="status"`, `aria-live="polite"`);
 *   - a popover is a disclosure, not a modal: `aria-expanded`/`aria-controls`,
 *     Escape and an outside press close it, and focus goes back to its toggle.
 *
 * `check-overlays` reads this file for those contracts, and refuses a
 * component that ships its own `<style>` block (a component's CSS belongs to
 * the themed stylesheet, where the pack can reach it).
 */
import { useEffect, useRef, useState } from 'react'

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function Dialog({ id, open, title, onClose, children }) {
  const panel = useRef(null)
  const returnTo = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    returnTo.current = document.activeElement
    const focusables = () => (panel.current ? [...panel.current.querySelectorAll(FOCUSABLE)] : [])
    focusables()[0]?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose(); return }
      if (e.key !== 'Tab') return
      const list = focusables()
      if (!list.length) return
      const first = list[0]
      const last = list[list.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      if (returnTo.current && typeof returnTo.current.focus === 'function') returnTo.current.focus()
    }
  }, [open, onClose])

  if (!open) return null
  const titleId = `${id}-title`
  return (
    <div className="dialog" role="dialog" aria-modal="true" aria-labelledby={titleId}>
      <div className="dialog__backdrop" onClick={onClose} />
      <div className="dialog__panel" ref={panel}>
        <h2 className="dialog__title" id={titleId}>{title}</h2>
        <button type="button" className="dialog__close" aria-label="Close" onClick={onClose}>×</button>
        <div className="dialog__body">{children}</div>
      </div>
    </div>
  )
}

export function Toast({ open, label = 'Notification', onDismiss, children }) {
  if (!open) return null
  return (
    <div className="toast" role="status" aria-live="polite" aria-label={label}>
      <span className="toast__body">{children}</span>
      {onDismiss ? <button type="button" className="toast__close" aria-label="Dismiss" onClick={onDismiss}>×</button> : null}
    </div>
  )
}

export function Popover({ id, label, trigger, align = 'right', children }) {
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const toggle = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') { setOpen(false); toggle.current?.focus() }
    }
    const onDown = (e) => {
      if (root.current && !root.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  return (
    <div className={`popover popover--${align}`} ref={root}>
      <button
        ref={toggle}
        type="button"
        className="popover__toggle"
        aria-expanded={open}
        aria-controls={id}
        aria-label={label}
        onClick={() => setOpen((v) => !v)}
      >
        {trigger}
      </button>
      <div className="popover__pane" id={id} hidden={!open}>{children}</div>
    </div>
  )
}
