/**
 * layout.jsx - the site's optional layout slots.
 *
 * AppLayout owns the frame (Nav/main/Footer, the theme axis, the scroll/mount
 * wiring). Export only the slots you want to replace:
 *   Nav, Main, Aside, Footer  - one component per slot
 *   Layout                    - wraps the whole frame ({ children })
 * Anything left undefined uses the shell's default; Main receives the routed
 * content as children. A custom Nav must render the theme axis or declare
 * `replacesShell` (layout:check enforces it).
 *
 * Site-owned: `update` never overwrites this file.
 */
export const slots = {}
