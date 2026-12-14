/** AppLayout - the shell frame; the site's layout.jsx overrides slots. */
import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { mountIslands } from './islands.js'
import { islands } from './AppIslands.jsx'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import { routes as siteRoutes } from './pages/routes.jsx'
import { slots as siteSlots } from './pages/layout.jsx'
import { ShellBefore, ShellAfter } from './pages/shell.jsx'
import NotFound from './pages/NotFound.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'instant' })
    const t = setTimeout(() => mountIslands(islands), 0)
    return () => clearTimeout(t)
  }, [pathname])
  return null
}

export default function AppLayout() {
  const { pathname } = useLocation()
  const slots = siteSlots || {}
  const NavSlot = slots.Nav || Nav
  const FooterSlot = slots.Footer || Footer
  const MainSlot = slots.Main
  const AsideSlot = slots.Aside
  const LayoutSlot = slots.Layout

  const routes = (
    <Routes key={pathname}>
      {siteRoutes.map(({ path, element }) => (
        <Route key={path} path={path} element={element} />
      ))}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )

  const frame = (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <ScrollToTop />
      <ShellBefore />
      <NavSlot />
      <main id="main">{MainSlot ? <MainSlot>{routes}</MainSlot> : routes}</main>
      {AsideSlot && <aside className="site-aside"><AsideSlot /></aside>}
      <FooterSlot />
      <ShellAfter />
    </>
  )

  return LayoutSlot ? <LayoutSlot>{frame}</LayoutSlot> : frame
}
