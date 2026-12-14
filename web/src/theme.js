/**
 * src/theme.js
 * The two theme axes as data (issue #20): light/dark and the paint scheme.
 * Shared by ThemeSwitch + SchemeSwitch. The paper map is GENERATED from the
 * theme pack (theme-paper.js), and so is the pre-paint boot that reads the
 * same localStorage keys (web/public/theme-boot.js): there is nothing to keep
 * in sync by hand.
 */

import site from './site.js'
import { PAPER, SCHEMES } from './theme-paper.js'
export { SCHEMES }
// Protocol constants (NOT brand): the localStorage keys the bootstrap and both
// switches share. They live in site.config.js so one place names them, but they
// stay stable across a rebrand.
export const THEME_KEY = site.theme.themeKey
export const SCHEME_KEY = site.theme.schemeKey

// The picker's presets come from the generated theme-paper.js (the pack is
// the source), so a custom pack does not need a shell edit. Petrol carries no
// CSS block (it IS the base tokens); the site's defaults come from site.config.js.
export const DEFAULT_SCHEME = site.theme.defaultScheme || 'petrol'
export const DEFAULT_MODE = site.theme.defaultMode || 'light'

// Each scheme's paper value per half - the one place a scheme touches the
// browser chrome (the theme-color meta / mobile URL bar).
export function paperFor(name, light) {
  return (PAPER[name] || PAPER.petrol)[light ? 'light' : 'dark']
}
