/**
 * src/components/Media.jsx
 * Media surfaces (theme layer R5).
 *
 * A frame that holds its shape before the bytes arrive: every embed rides an
 * aspect box, so a late video does not shove the page under the reader's
 * cursor. Every iframe carries a title, because an embed with no name is a
 * hole in the a11y tree. `check-media` refuses the bare tags on a site
 * surface; the classes live in the themed stylesheet.
 *
 * Stateless and server-renderable: no effects, no clock.
 */

const RATIOS = { '16x9': '16x9', '4x3': '4x3', '1x1': '1x1', '21x9': '21x9' }

export function AspectBox({ ratio = '16x9', children, className = '' }) {
  const name = RATIOS[ratio] || RATIOS['16x9']
  return <div className={`media media--${name}${className ? ` ${className}` : ''}`}>{children}</div>
}

export function Figure({ caption, children }) {
  return (
    <figure className="fig">
      {children}
      {caption ? <figcaption className="fig__caption">{caption}</figcaption> : null}
    </figure>
  )
}

export function Video({ src, poster, label, ratio = '16x9' }) {
  return (
    <AspectBox ratio={ratio}>
      <video className="media__frame" controls preload="metadata" poster={poster} aria-label={label}>
        <source src={src} />
      </video>
    </AspectBox>
  )
}

export function Audio({ src, label }) {
  return <audio className="media__audio" controls preload="metadata" src={src} aria-label={label} />
}

export function Embed({ src, title, allow, ratio = '16x9' }) {
  return (
    <AspectBox ratio={ratio}>
      <iframe
        className="media__frame"
        src={src}
        title={title}
        allow={allow}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </AspectBox>
  )
}
