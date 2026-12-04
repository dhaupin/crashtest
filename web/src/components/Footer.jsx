import { Link } from 'react-router-dom'
import site from '../site.js'

/** The ONE footer: copyright + org, terms/privacy, npm, and the docs crosslink. */
export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <span>© {year} <a href={site.org.url} target="_blank" rel="noopener">{site.org.name}</a></span>
        <Link to="/terms">Terms</Link>
        <Link to="/privacy">Privacy</Link>
        {site.npm && <a href={site.npm} target="_blank" rel="noopener">npm</a>}
        <a href={site.docs.url} target="_blank" rel="noopener">Docs</a>
      </div>
    </footer>
  )
}
