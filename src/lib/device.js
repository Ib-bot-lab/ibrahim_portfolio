/** True on phones / tablets / small screens — used to skip heavy effects.
 *  (hover: none)     — pure touch devices (no attached mouse)
 *  (pointer: coarse) — any device whose primary pointer is a finger, even if
 *                      hover is technically available (many Android / iPads)
 *  (max-width: 860px) — small viewport fallback
 */
export const isLowPower =
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: none), (pointer: coarse), (max-width: 860px)').matches
