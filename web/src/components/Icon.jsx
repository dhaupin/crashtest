/**
 * src/components/Icon.jsx
 * The icon registry (theme layer R6).
 *
 * One place knows what an icon is. A surface asks for a name; the registry
 * owns the path data, the default fill, and the a11y shape - `aria-hidden`
 * unless the caller passes a `label`, in which case it becomes an image with
 * that name. `check-icons` refuses a name the registry does not hold and a raw
 * `<svg>` on a surface that carries no a11y attribute.
 *
 * Sizes ride the pack's type scale (`--icon-sm|md|lg`), never a pixel literal.
 */

const ICONS = {
  github: {
    viewBox: '0 0 24 24',
    fill: 'currentColor',
    d: 'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z',
  },
  sun: {
    stroke: 'currentColor',
    strokeWidth: 2,
    d: 'M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41',
    circle: { cx: 12, cy: 12, r: 4 },
  },
  moon: {
    stroke: 'currentColor',
    strokeWidth: 2,
    d: 'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z',
  },
  menu: {
    stroke: 'currentColor',
    strokeWidth: 2,
    d: 'M3 6h18M3 12h18M3 18h18',
  },
  check: {
    stroke: 'currentColor',
    strokeWidth: 2,
    d: 'M20 6 9 17l-5-5',
  },
  external: {
    stroke: 'currentColor',
    strokeWidth: 2,
    d: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3',
  },
  search: {
    stroke: 'currentColor',
    strokeWidth: 2,
    d: 'M11 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM21 21l-4.35-4.35',
  },
}

export const ICON_NAMES = Object.keys(ICONS)

export function Icon({ name, size = 'md', label, className = '' }) {
  const icon = ICONS[name]
  if (!icon) return null
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': 'true' }
  const stroke = icon.stroke ? { stroke: icon.stroke, strokeWidth: icon.strokeWidth, fill: 'none' } : { fill: icon.fill }

  return (
    <svg className={`icon icon--${size}${className ? ` ${className}` : ''}`} viewBox={icon.viewBox || '0 0 24 24'} {...stroke} {...a11y}>
      {icon.circle ? <circle {...icon.circle} /> : null}
      <path d={icon.d} />
    </svg>
  )
}
