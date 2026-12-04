// accent.mjs - the accent matcher for adopt-icons.mjs. Dependency-free so
// the battery can prove the mask follows --accent, not a fixed hue family.
export function hexToRgb(hex) {
  const h = String(hex).replace('#', '')
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
  if (!/^[0-9a-f]{6}$/i.test(full)) throw new Error(`expected a 3- or 6-digit hex colour, got ${hex}`)
  return [parseInt(full.slice(0, 2), 16), parseInt(full.slice(2, 4), 16), parseInt(full.slice(4, 6), 16)]
}

export function accentMatcher(hex, tolerance = 70) {
  const [r, g, b] = hexToRgb(hex)
  return (pr, pg, pb) => Math.hypot(pr - r, pg - g, pb - b) <= tolerance
}
