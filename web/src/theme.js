/**
 * src/theme.js
 * The two theme axes as data (issue #20): light/dark and the paint scheme.
 * Shared by ThemeSwitch + SchemeSwitch and mirrored by index.html's pre-paint
 * bootstrap and the docs layout - keep the key names and the paper map in
 * sync with all three (the no-flash bootstrap reads the same keys).
 */

import site from './site.js'
// Protocol constants (NOT brand): the localStorage keys the bootstrap and both
// switches share. They live in site.config.js so one place names them, but they
// stay stable across a rebrand.
export const THEME_KEY = site.theme.themeKey
export const SCHEME_KEY = site.theme.schemeKey

// The shipped presets. Petrol carries no CSS block (it IS the base tokens);
// the site's defaults come from site.config.js.
export const SCHEMES = ['petrol', 'golden', 'jade', 'bestiary']
export const DEFAULT_SCHEME = site.theme.defaultScheme || 'petrol'
export const DEFAULT_MODE = site.theme.defaultMode || 'light'

// Each scheme's paper value per half - the one place a scheme touches the
// browser chrome (the theme-color meta / mobile URL bar).
const PAPER = {
  petrol: { dark: '#0a1113', light: '#edf3f2' },
  golden: { dark: '#121011', light: '#f6f1e7' },
  jade:   { dark: '#121011', light: '#f6f1e7' },
  bestiary: { dark: '#12100e', light: '#f4efe6' },
}

export function paperFor(name, light) {
  return (PAPER[name] || PAPER.petrol)[light ? 'light' : 'dark']
}
