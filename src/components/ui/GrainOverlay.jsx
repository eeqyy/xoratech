// Ringan & bebas loop rAF: noise statis via SVG data-URI + scanline tipis
const NOISE_SVG =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")"

export default function GrainOverlay({ opacity = 0.035 }) {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[45] hidden md:block"
        style={{
          backgroundImage: NOISE_SVG,
          backgroundRepeat: 'repeat',
          opacity,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[46] hidden md:block"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent 0 2px, rgba(0,0,0,0.025) 2px 3px)',
        }}
      />
    </>
  )
}
