/**
 * ssr.config.js - the prestruct engine's config, DERIVED from site.config.js.
 *
 * This file is an ADAPTER, not a second source of truth: it imports the one
 * identity file and reshapes it into what prestruct expects. Edit site.config.js,
 * not this file.
 */
import site from '../site.config.js'

export default {
  siteUrl: site.url,
  siteName: site.name,
  breadcrumb: true,
  author: site.author,
  tagline: site.tagline,
  ogImage: `${site.url}/og-image.png`,
  keywords: site.keywords,
  robots: site.robots,
  routes: site.routes,
  notFound: site.notFound,
}
