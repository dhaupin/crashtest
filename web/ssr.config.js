/**
 * ssr.config.js - the prestruct engine's config, DERIVED from site.config.js
 * plus the site-owned pages/seo.js overrides.
 *
 * This file is an ADAPTER, not a second source of truth: it imports the one
 * identity file and reshapes it into what prestruct expects (siteUrl, siteName,
 * routes, notFound). prestruct reads exactly what it always read, so the engine
 * needs no change and no engine depends on Crashtest. Edit site.config.js and
 * pages/seo.js, not this file.
 *
 * Filled by `prestruct build` (inject-brand + prerender): the site's SEO tags
 * and route list. One route entry per Route in src/AppLayout.jsx (or in the
 * site-owned pages/routes.jsx registry).
 */
import site from './src/site.config.js'
import { seo } from './src/pages/seo.js'

const { routes: seoRoutes = [], ...seoRest } = seo || {}

export default {
  siteUrl: `${site.url}${site.mount && site.mount.path !== '/' ? site.mount.path.replace(/\/$/, '') : ''}`,
  siteName: site.name,
  breadcrumb: true,
  author: site.author,
  tagline: site.tagline,
  ogImage: {
    url: `${site.url}/og-image.png`,
    type: 'image/png',
    width: 1200,
    height: 630,
    alt: `${site.name} - ${site.tagline}`,
  },
  keywords: site.keywords,
  robots: site.robots,
  routes: seoRoutes.length ? seoRoutes : site.routes,
  notFound: site.notFound,
  // #151: a static-profile site ships the prerendered HTML and no client
  // runtime. The decision is the identity file's (profile: 'static'), not a
  // build flag, so `npm run build` is the same command for every site and a
  // stamped site cannot forget which profile it is. Emitted ONLY for the static
  // profile: an engine that predates the mode warns on an unknown key, and
  // every other profile's build must stay byte-identical to today's.
  ...(site.profile === 'static' ? { hydrate: false } : {}),
  ...seoRest,
}
