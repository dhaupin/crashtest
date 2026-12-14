import { Link } from 'react-router-dom'
import site from '../site.js'
import { FOOTER_EXTRAS } from './navItems.js'

/** The ONE footer: copyright + org, the site's footer extras, npm, and docs. */
export default function Footer() {
  const year = new Date().getFullYear()
  const copyright = site.copyright || site.maker || site.org
  return (
    <footer className="footer">
      {site.footerNote && <div className="wrap footer-note">{site.footerNote}</div>}
      <div className="wrap footer-inner">
        <span>© {year} <a href={copyright.url} target="_blank" rel="noopener">{copyright.label || copyright.name}</a></span>
        {FOOTER_EXTRAS.map(i => (
          i.href.startsWith('/')
            ? <Link key={i.label} to={i.href}>{i.label}</Link>
            : <a key={i.label} href={i.href} target="_blank" rel="noreferrer">{i.label}</a>
        ))}
        {site.npm && <a href={site.npm} target="_blank" rel="noopener">npm</a>}
        {site.docs?.enabled !== false && site.docs?.url && <a href={site.docs.url} target="_blank" rel="noopener">Docs</a>}
      </div>
    </footer>
  )
}
