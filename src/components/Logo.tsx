/*
  The Ring (Brand p.5), clean version. This is a draft drawn in code from the
  written description; the real artwork is to be redrawn by a designer.
  Keep every use of the logo going through this file so it can be swapped once.
*/

type RingProps = {
  /** Spin as the loading indicator, one turn per second. */
  spinning?: boolean
  className?: string
}

export function Ring({ spinning = false, className = '' }: RingProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={`${spinning ? 'animate-spin motion-reduce:animate-none' : ''} ${className}`}
    >
      <path d="M50 16 A34 34 0 1 1 20.56 33" fill="none" stroke="currentColor" strokeWidth="16" />
      <polygon points="30.6,15.7 6.7,25 34.4,41" className="fill-spray" />
    </svg>
  )
}

type LogoProps = {
  /** Height of the wordmark in px. */
  size?: number
}

/** Horizontal lockup for dark backgrounds: BOLZ in the current text colour, 360 in Cone Orange. */
export function Logo({ size = 28 }: LogoProps) {
  return (
    <span
      role="img"
      aria-label="Bolz 360"
      className="inline-flex items-center font-display uppercase leading-none"
      style={{ fontSize: size }}
    >
      <span aria-hidden="true">B</span>
      <Ring className="mx-[0.02em] h-[0.95em] w-[0.95em]" />
      <span aria-hidden="true">LZ</span>
      <span aria-hidden="true" className="ml-[0.2em] -rotate-6 font-sticker text-[0.8em] text-cone">
        360
      </span>
    </span>
  )
}

/** Full-screen loading state: the spinning ring, with text for reduced motion and screen readers. */
export function Loading() {
  return (
    <div role="status" className="on-dark flex min-h-dvh flex-col items-center justify-center gap-4 bg-tarmac text-chalk">
      <Ring spinning className="h-16 w-16" />
      <span className="label">Loading</span>
    </div>
  )
}
