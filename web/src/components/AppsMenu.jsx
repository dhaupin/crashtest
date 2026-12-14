// The suite launcher: it rides just LEFT of the header's menu trigger and
// reads the site's own `apps` list, so the shell never hardcodes a suite.
// An empty list renders nothing (the adopter's default).
//
// It is a Popover, not a bespoke disclosure: the overlay primitive owns the
// Escape/outside-press/focus-return contract, and the CSS lives in the themed
// stylesheet instead of a `<style>` block this component would carry.
import { Popover } from './Overlay.jsx'
import site from '../site.js'

const APPS = Array.isArray(site.apps) ? site.apps : []

export default function AppsMenu() {
  if (!APPS.length) return null
  return (
    <Popover
      id="apps-menu-pane"
      label="Apps menu"
      trigger={
        <svg className="popover__icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="5" cy="5" r="1.9"/><circle cx="12" cy="5" r="1.9"/><circle cx="19" cy="5" r="1.9"/>
          <circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/>
          <circle cx="5" cy="19" r="1.9"/><circle cx="12" cy="19" r="1.9"/><circle cx="19" cy="19" r="1.9"/>
        </svg>
      }
    >
      <nav aria-label="Suite apps">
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
    </Popover>
  )
}
