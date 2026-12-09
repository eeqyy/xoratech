import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { PageHeader } from '../components/ui/SectionHeader'
import { PixelTag } from '../components/ui/Button.jsx'
import PixelArrow from '../components/ui/PixelArrow'
import Icon from '../components/ui/Icon'
import PortfolioVisual from '../components/ui/PortfolioVisual'
import { lenisStart, lenisStop } from '../lib/smooth'
import { portfolio, portfolioFilters } from '../data/portfolio'
import { EASE } from '../components/motion/constants'

export default function PortofolioPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [activeFilter, setActiveFilter] = useState('semua')
  const [selected, setSelected] = useState(() => {
    const id = Number(searchParams.get('project'))
    return portfolio.find((p) => p.id === id) || null
  })

  const filtered =
    activeFilter === 'semua'
      ? portfolio
      : portfolio.filter((p) => p.category === activeFilter)

  const openProject = (item) => {
    setSelected(item)
    setSearchParams({ project: String(item.id) }, { replace: true })
  }

  const closeProject = () => {
    setSelected(null)
    if (searchParams.has('project')) {
      const next = new URLSearchParams(searchParams)
      next.delete('project')
      setSearchParams(next, { replace: true })
    }
  }

  useEffect(() => {
    if (!selected) return
    lenisStop()
    const prevOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeProject()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.documentElement.style.overflow = prevOverflow
      lenisStart()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected])

  return (
    <div>
      <title>Portofolio Proyek — Xora</title>
      <meta
        name="description"
        content="Lihat studi kasus dan portofolio website, aplikasi mobile, dashboard, e-commerce, dan sistem informasi yang dikembangkan tim Xora."
      />

      <PageHeader
        index="02"
        kicker="Portofolio"
        titleLines={['Karya terpilih yang', 'kami kembangkan']}
        description="Website, aplikasi, dan sistem informasi yang telah berjalan untuk berbagai klien. Pilih proyek untuk membaca studi kasusnya."
      />

      <section data-nav-theme="light" className="bg-cream py-14 sm:py-20">
        <div className="editorial-wrap">
          {/* Filter editorial dengan garis bawah tipis */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-6 border-b border-primary/12 pb-5">
            <div className="flex flex-wrap gap-7" role="tablist" aria-label="Filter portofolio">
              {portfolioFilters.map((filter) => {
                const isActive = activeFilter === filter.value
                return (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    key={filter.value}
                    onClick={() => setActiveFilter(filter.value)}
                    data-active={isActive ? 'true' : undefined}
                    className={`suki-link pb-1 font-mono text-xs uppercase tracking-[0.14em] transition-colors ${
                      isActive ? 'text-primary' : 'text-primary/50 hover:text-primary'
                    }`}
                  >
                    {filter.label}
                  </button>
                )
              })}
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary/45">
              {filtered.length} Proyek
            </span>
          </div>

          <motion.div layout className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((item, idx) => (
                <motion.article
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="group flex flex-col border-t border-primary/15 pt-5"
                >
                  <button
                    type="button"
                    onClick={() => openProject(item)}
                    className="flex h-full flex-col text-left"
                  >
                    <div className="flex w-full items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-primary/50">
                      <span>{String(idx + 1).padStart(2, '0')} · {item.categoryLabel}</span>
                      <span>{item.year}</span>
                    </div>

                    <div className="relative my-3.5 aspect-[16/10] w-full overflow-hidden border border-primary/12">
                      <PortfolioVisual item={item} />
                    </div>

                    <div className="flex w-full items-start justify-between gap-3 pt-1">
                      <h2 className="text-xl font-medium tracking-[-0.02em] text-primary sm:text-2xl">
                        {item.title}
                      </h2>
                      <PixelArrow className="mt-1.5 h-3.5 w-3.5 shrink-0 text-primary/45 transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary" />
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-primary/60">{item.impact}</p>
                    <p className="mt-3 text-sm leading-relaxed text-primary/65">{item.description}</p>

                    <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.slice(0, 3).map((tag) => (
                          <PixelTag key={tag}>{tag}</PixelTag>
                        ))}
                      </div>
                      {item.liveUrl && (
                        <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-primary/65">
                          <span className="h-1.5 w-1.5 bg-pixel" />
                          Live
                        </span>
                      )}
                    </div>
                  </button>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <motion.div
            key="portfolio-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-primary-deep/75 p-4 backdrop-blur-sm sm:p-6"
            onClick={closeProject}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.35, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-primary/20 bg-cream"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <PortfolioVisual item={selected} compact />
                <button
                  type="button"
                  onClick={closeProject}
                  aria-label="Tutup detail proyek"
                  className="absolute right-4 top-4 grid h-10 w-10 place-items-center border border-cream/35 bg-primary-deep/80 text-cream transition-colors hover:border-pixel hover:text-pixel"
                >
                  <Icon name="close" className="h-4 w-4" />
                </button>
                <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-center justify-between gap-2">
                  <span className="border border-pixel/50 bg-primary-deep/85 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-pixel">
                    {selected.categoryLabel} · {selected.year}
                  </span>
                  <span className="border border-cream/25 bg-primary-deep/85 px-2.5 py-1 font-mono text-[11px] text-cream">
                    {selected.impact}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-10">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary/55">{selected.client}</p>
                <h2 id="portfolio-modal-title" className="mt-2 text-3xl font-medium tracking-[-0.03em] text-primary">
                  {selected.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-primary/70 sm:text-base">{selected.description}</p>

                <div className="mt-8 grid gap-8 border-y border-primary/12 py-6 sm:grid-cols-2">
                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary/55">Tantangan</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-primary/75">{selected.challenge}</p>
                  </div>
                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary/55">Solusi</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-primary/75">{selected.solution}</p>
                  </div>
                </div>

                <div className="mt-7">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary/55">Deliverable</h3>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {selected.deliverables.map((d) => (
                      <li key={d} className="flex items-center gap-2.5 text-sm text-primary">
                        <span className="h-1.5 w-1.5 shrink-0 bg-primary" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-primary/12 pt-6">
                  <div className="flex flex-wrap gap-2">
                    {selected.tags.map((tag) => (
                      <PixelTag key={tag}>{tag}</PixelTag>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    {selected.liveUrl && (
                      <a
                        href={selected.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-primary/25 px-5 py-3 text-sm font-medium text-primary transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-cream"
                      >
                        <span>Kunjungi Live ↗</span>
                      </a>
                    )}
                    <Link
                      to={`/kontak?layanan=${encodeURIComponent(selected.serviceTarget || selected.categoryLabel)}`}
                      onClick={closeProject}
                      className="group inline-flex items-center gap-2.5 border border-primary bg-primary px-6 py-3 text-sm font-medium text-cream transition-colors duration-300 hover:bg-primary-deep hover:border-primary-deep"
                    >
                      <span>Bangun Proyek Serupa</span>
                      <PixelArrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
