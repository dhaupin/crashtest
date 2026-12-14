/**
 * src/components/Tooltip.jsx
 * Tooltip (theme layer R6).
 *
 * A tooltip is a name for something the eye already recognises. It opens on
 * hover and on keyboard focus, it is described - not labelled - so the trigger
 * keeps its own name, and Escape dismisses it (WCAG 1.4.13: content that
 * appears on hover or focus must be dismissible, hoverable, and persistent).
 *
 * The bubble stays in the DOM and is hidden by CSS, so `aria-describedby`
 * always resolves and a screen reader can read it before it is ever opened.
 */

import { cloneElement, useId, useState } from 'react'

export function Tooltip({ label, children, placement = 'top' }) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const trigger = cloneElement(children, { 'aria-describedby': id })

  return (
    <span
      className="tooltip"
      data-open={open ? '' : undefined}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      onKeyDown={(event) => { if (event.key === 'Escape') setOpen(false) }}
    >
      {trigger}
      <span className={`tooltip__bubble tooltip__bubble--${placement}`} role="tooltip" id={id}>
        {label}
      </span>
    </span>
  )
}
