// The suite launcher: it rides just LEFT of the header's menu trigger and
// reads the site's own `apps` list, so the shell never hardcodes a suite.
// An empty list renders nothing (the adopter's default).
import { useEffect, useState } from 'react'
import site from '../site.js'

const APPS = Array.isArray(site.apps) ? site.apps : []

export default function AppsMenu() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  if (!APPS.length) return null

  return (
    <div className="apps-menu">
      <style>{STYLE}</style>
      <button
        type="button"
        className="apps-menu__toggle"
        aria-expanded={open}
        aria-controls="apps-menu-pane"
        aria-label="Apps menu"
        onClick={() => setOpen((v) => !v)}
      >
        <svg className="apps-menu__grid" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="5" r="1.9"/><circle cx="12" cy="5" r="1.9"/><circle cx="19" cy="5" r="1.9"/><circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/><circle cx="5" cy="19" r="1.9"/><circle cx="12" cy="19" r="1.9"/><circle cx="19" cy="19" r="1.9"/></svg>
      </button>
      <nav id="apps-menu-pane" className="apps-menu__pane" hidden={!open} aria-label="Suite apps">
        <ul className="apps-menu__list">
          {APPS.map((app) => (
            <li className="apps-menu__item" key={app.id || app.url}>
              <a className="apps-menu__link" href={app.url}>
                <span className="apps-menu__name">{app.name}</span>
                {app.blurb && <span className="apps-menu__blurb">{app.blurb}</span>}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}

// Self-contained so the emitted bytes need no host CSS, and every color rides
// the theme tokens.
const STYLE = `/* The apps menu pane. Self-contained + token-colored. */
.apps-menu { position: relative; }
.apps-menu__toggle {
  display: inline-flex; align-items: center; justify-content: center;
  background: none; border: 1px solid var(--line); border-radius: 8px;
  color: var(--ink); cursor: pointer; padding: 7px;
}
.apps-menu__toggle:hover,
.apps-menu__toggle[aria-expanded="true"] { border-color: var(--accent); color: var(--accent); }
.apps-menu__grid { width: 18px; height: 18px; display: block; }
.apps-menu__pane {
  position: absolute; z-index: 30; top: calc(100% + 8px); right: 0;
  width: min(340px, 86vw); max-height: min(70vh, 520px); overflow-y: auto;
  background: var(--surface); border: 1px solid var(--line); border-radius: 12px;
  box-shadow: 0 18px 44px rgba(0, 0, 0, .4); padding: 8px;
}
.apps-menu__pane[hidden] { display: none; }
.apps-menu__list { list-style: none; margin: 0; padding: 0; }
.apps-menu__item + .apps-menu__item { border-top: 1px solid var(--line); }
.apps-menu__link {
  display: block; padding: 10px 12px; border-radius: 8px;
  text-decoration: none; border-left: 3px solid transparent;
}
.apps-menu__link:hover { background: var(--raised); border-left-color: var(--accent); }
.apps-menu__name { display: block; color: var(--ink); font-size: 14px; font-weight: 600; }
.apps-menu__link:hover .apps-menu__name { color: var(--accent); }
.apps-menu__blurb { display: block; color: var(--ink-soft); font-size: 12.5px; line-height: 1.45; margin-top: 2px; }
.apps-menu__link:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }`
