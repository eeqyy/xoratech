import { useRef } from 'react'
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { EASE } from '../motion/constants'

const ASPECTS = {
  portrait: 'aspect-[4/5]',
  tall: 'aspect-[3/4]',
  landscape: 'aspect-[4/3]',
  wide: 'aspect-[16/9]',
  cinema: 'aspect-[21/9]',
  square: 'aspect-square',
}

const RATIO_LABELS = {
  portrait: '4 : 5',
  tall: '3 : 4',
  landscape: '4 : 3',
  wide: '16 : 9',
  cinema: '21 : 9',
  square: '1 : 1',
}

// Bingkai foto editorial bersih (tanpa garis tepi berlebih) dengan curtain reveal + parallax halus
export default function EditorialPhoto({
  src = null,
  alt = '',
  figure = 'FIG. 01',
  caption = '',
  photoHint = 'Tempatkan foto editorial di sini',
  aspect = 'portrait',
  tone = 'cobalt',
  dark = false,
  parallaxOffset = 36,
  className = '',
}) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [-parallaxOffset, parallaxOffset])

  const aspectCls = ASPECTS[aspect] || ASPECTS.portrait
  const ratioLabel = RATIO_LABELS[aspect] || '4 : 5'

  const surfaceStyles = {
    cobalt: { bg: 'bg-primary', text: 'text-cream', muted: 'text-cream/65' },
    deep: { bg: 'bg-primary-deep', text: 'text-cream', muted: 'text-cream/60' },
    soft: { bg: 'bg-[#EEF2FA]', text: 'text-primary', muted: 'text-primary/60' },
  }

  const s = surfaceStyles[tone] || surfaceStyles.cobalt

  return (
    <figure className={`group ${className}`.trim()}>
      <motion.div
        ref={ref}
        initial={reduce ? false : { clipPath: 'inset(10% 0% 0% 0%)', opacity: 0.4 }}
        animate={inView || reduce ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 } : undefined}
        transition={{ duration: 1.05, ease: EASE }}
        className={`relative w-full overflow-hidden ${aspectCls}`}
      >
        <motion.div
          style={reduce ? undefined : { y }}
          className="absolute inset-x-0 -top-[12%] h-[124%] w-full will-change-transform"
        >
          {src ? (
            <>
              <motion.img
                src={src}
                alt={alt || caption || photoHint}
                loading="lazy"
                decoding="async"
                initial={reduce ? false : { scale: 1.09 }}
                animate={inView || reduce ? { scale: 1 } : undefined}
                transition={{ duration: 1.25, ease: EASE }}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-primary/[0.08] mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0"
              />
              <div
                aria-hidden="true"
                className="type-label pointer-events-none absolute bottom-[12%] right-4 translate-y-2 bg-primary-deep/80 px-2.5 py-1 text-cream opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
              >
                {figure} · {ratioLabel}
              </div>
            </>
          ) : (
            <div className={`relative flex h-full w-full flex-col justify-between p-8 ${s.bg} ${s.text}`}>
              <div className="type-label flex items-center justify-between pt-[9%]">
                <span>{figure}</span>
                <span className={s.muted}>{ratioLabel}</span>
              </div>
              <div className="mx-auto my-auto max-w-xs text-center">
                <p className={`type-label ${s.muted}`}>Placeholder Foto</p>
                <p className="type-body mt-2.5">{photoHint}</p>
              </div>
              <div className={`type-label flex items-center justify-between pb-[9%] ${s.muted}`}>
                <span>XORA</span>
                <span>EDITORIAL</span>
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>

      {(caption || figure) && (
        <figcaption
          className={`type-label mt-4 flex items-baseline justify-between gap-4 normal-case tracking-[0.02em] transition-colors duration-300 ${
            dark
              ? 'text-cream/60 group-hover:text-cream/85'
              : 'text-primary/55 group-hover:text-primary/85'
          }`}
        >
          <span>{caption || photoHint}</span>
          <span className="shrink-0 uppercase tracking-[0.14em] opacity-70">{figure}</span>
        </figcaption>
      )}
    </figure>
  )
}
