// People who turn on "reduce motion" in their phone or PC settings get
// the same site with the movement switched off.
export const motionOK = !window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Use for every GSAP duration so reduced-motion visitors get instant changes. */
export const dur = (seconds: number) => (motionOK ? seconds : 0)
