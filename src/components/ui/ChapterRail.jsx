import { useEffect, useState } from 'react'
import { scrollToTarget } from '../../lib/smooth'

// Navigasi bab vertikal ultra-minimal di sisi kanan desktop:
// memperlihatkan posisi baca secara tenang & bisa diklik untuk meluncur halus ke tiap bab.
export default function ChapterRail({ chapters = [] }) {
  const [activeId, setActiveId] = useState(chapters[0]?.id || '')
  const [dark, setDark] = useState(true)

  useEffect(() => {
    const els = chapters.map((c) => document.getElementById(c.id)).filter(Boolean)
    if (!els.length) return

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) {
          setActiveId(visible.target.id)
          setDark(visible.target.dataset.navTheme === 'dark')
        }
      },
      { rootMargin: '-35% 0px -35% 0px', threshold: [0, 0.2, 0.5] }
    )

    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [chapters])

  if (!chapters.length) return null

  return (
    <nav
      aria-label="Navigasi bab halaman"
      className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 2xl:flex"
    >
      {chapters.map((ch) => {
        const isActive = ch.id === activeId
        return (
          <button
            key={ch.id}
            type="button"
            onClick={() => scrollToTarget(`#${ch.id}`)}
            aria-label={`Ke ${ch.label}`}
            aria-current={isActive ? 'location' : undefined}
            className="group flex items-center gap-2.5 py-0.5 text-right"
          >
            <span
              className={`font-mono text-[10px] uppercase tracking-[0.16em] transition-all duration-300 ${
                isActive
                  ? dark
                    ? 'translate-x-0 text-cream opacity-95'
                    : 'translate-x-0 text-primary opacity-95'
                  : dark
                    ? 'translate-x-1 text-cream/60 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                    : 'translate-x-1 text-primary/60 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
              }`}
            >
              {ch.code} · {ch.label}
            </span>
            <span
              className={`block transition-all duration-300 ${
                isActive
                  ? dark
                    ? 'h-2 w-5 bg-pixel'
                    : 'h-2 w-5 bg-primary'
                  : dark
                    ? 'h-1.5 w-1.5 bg-cream/30 group-hover:w-3 group-hover:bg-cream/80'
                    : 'h-1.5 w-1.5 bg-primary/25 group-hover:w-3 group-hover:bg-primary/70'
              }`}
            />
          </button>
        )
      })}
    </nav>
  )
}
