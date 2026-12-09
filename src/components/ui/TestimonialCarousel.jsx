import { useCallback, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import PixelArrow from './PixelArrow'

export default function TestimonialCarousel({ items = [] }) {
  const trackRef = useRef(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()

  const count = items.length

  const scrollToIndex = useCallback(
    (i) => {
      const track = trackRef.current
      if (!track || count === 0) return
      const idx = ((i % count) + count) % count
      const children = Array.from(track.children)
      const target = children[idx]
      if (!target) return
      track.scrollTo({
        left: target.offsetLeft - track.offsetLeft,
        behavior: reduce ? 'auto' : 'smooth',
      })
      setIndex(idx)
    },
    [count, reduce]
  )

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let t = 0
    const onScroll = () => {
      window.clearTimeout(t)
      t = window.setTimeout(() => {
        const slides = Array.from(track.children)
        if (!slides.length) return
        const left = track.scrollLeft
        let best = 0
        let bestDist = Infinity
        slides.forEach((el, i) => {
          const d = Math.abs(el.offsetLeft - track.offsetLeft - left)
          if (d < bestDist) {
            bestDist = d
            best = i
          }
        })
        setIndex(best)
      }, 90)
    }
    track.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      track.removeEventListener('scroll', onScroll)
      window.clearTimeout(t)
    }
  }, [])

  useEffect(() => {
    if (reduce || paused || count < 2) return
    const id = window.setInterval(() => {
      scrollToIndex(index + 1)
    }, 6500)
    return () => window.clearInterval(id)
  }, [reduce, paused, count, index, scrollToIndex])

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        ref={trackRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-10 overflow-x-auto pb-2"
        data-lenis-prevent
      >
        {items.map((t, idx) => {
          const isActive = idx === index
          return (
            <figure
              key={t.name}
              className={`flex w-[86vw] shrink-0 snap-start flex-col justify-between border-t pt-8 transition-opacity duration-500 md:w-[46%] lg:w-[42%] ${
                isActive ? 'border-primary opacity-100' : 'border-primary/20 opacity-70 hover:opacity-100'
              }`}
            >
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary/45">
                  {String(idx + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                </span>
                <blockquote className="mt-5 text-xl font-normal leading-[1.45] tracking-[-0.015em] text-primary sm:text-2xl">
                  “{t.quote}”
                </blockquote>
              </div>
              <figcaption className="mt-10 border-t border-primary/10 pt-5">
                <div className="text-sm font-medium text-primary">{t.name}</div>
                <div className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-primary/55">
                  {t.role}
                </div>
              </figcaption>
            </figure>
          )
        })}
      </div>

      <div className="mt-12 flex items-center justify-between border-t border-primary/12 pt-6">
        <div className="flex items-center gap-2">
          {items.map((_, i) => (
            <button
              type="button"
              key={i}
              onClick={() => scrollToIndex(i)}
              aria-label={`Ke testimoni ${i + 1}`}
              className={`h-1.5 transition-all duration-300 ${
                i === index ? 'w-8 bg-primary' : 'w-2 bg-primary/20 hover:bg-primary/45'
              }`}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollToIndex(index - 1)}
            aria-label="Testimoni sebelumnya"
            className="grid h-10 w-10 place-items-center border border-primary/20 text-primary transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-cream"
          >
            <PixelArrow direction="l" className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => scrollToIndex(index + 1)}
            aria-label="Testimoni berikutnya"
            className="grid h-10 w-10 place-items-center border border-primary/20 text-primary transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-cream"
          >
            <PixelArrow direction="r" className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
