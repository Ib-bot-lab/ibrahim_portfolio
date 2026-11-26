/** True on phones / tablets / small screens — used to skip heavy effects. */
export const isLowPower =
  typeof window !== 'undefined' && window.matchMedia('(hover: none), (max-width: 860px)').matches
