/**
 * seo.js - the site's prestruct overrides.
 *
 * Merged over the shell's ssr.config.js base: `routes` extends the prerender
 * list; every other key overrides the base (jsonLdDefaults, breadcrumb, llms,
 * robots, ogImage, ...).
 *
 * Site-owned: `update` never overwrites this file.
 */
export const seo = {}
