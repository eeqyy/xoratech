import { useState } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import RevealHeading from '../components/motion/RevealHeading'
import { SectionKicker, PixelTag } from '../components/ui/Button.jsx'
import Icon from '../components/ui/Icon'
import PixelArrow from '../components/ui/PixelArrow'
import { services, findService } from '../data/services'
import { EASE } from '../components/motion/constants'

export default function LayananDetailPage() {
  const { categorySlug, serviceSlug } = useParams()
  const category = services[categorySlug]

  if (!category) {
    return <Navigate to="/layanan" replace />
  }

  if (!serviceSlug) {
    return <CategoryLanding category={category} />
  }

  const service = findService(categorySlug, serviceSlug)
  if (!service) {
    return <Navigate to={`/layanan/${categorySlug}`} replace />
  }

  return <ServiceDetail service={service} category={category} />
}

function CategoryLanding({ category }) {
  return (
    <div>
      <title>{`${category.title} — Layanan Xora`}</title>
      <meta name="description" content={category.description} />

      <section data-nav-theme="dark" className="bg-primary py-14 text-cream sm:py-20">
        <div className="editorial-wrap">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionKicker dark>{category.kicker}</SectionKicker>
              <RevealHeading
                as="h1"
                lines={[category.title]}
                className="text-4xl font-medium leading-[1.04] tracking-[-0.035em] text-cream sm:text-5xl"
              />
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-cream/75 lg:ml-auto lg:max-w-md">
                {category.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section data-nav-theme="light" className="bg-cream py-16 sm:py-20">
        <div className="editorial-wrap">
          <div className="grid border-t border-primary/12 sm:grid-cols-2 lg:grid-cols-3">
            {category.services.map((s, idx) => (
              <Link
                key={s.slug}
                to={`/layanan/${category.slug}/${s.slug}`}
                className="group flex flex-col justify-between border-b border-primary/12 py-7 transition-colors duration-300 hover:bg-primary/[0.025] sm:px-6 lg:border-r lg:[&:nth-child(3n)]:border-r-0 lg:[&:nth-child(3n+1)]:pl-0 lg:[&:nth-child(3n)]:pr-0"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-primary/45">
                      {String(idx + 1).padStart(2, '0')} · {s.timeline}
                    </span>
                    <PixelArrow className="h-3.5 w-3.5 text-primary/45 transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary" />
                  </div>
                  <h2 className="mt-4 text-xl font-medium tracking-[-0.02em] text-primary">
                    {s.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-primary/65">{s.short}</p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-primary/10 pt-3.5 font-mono text-[11px] uppercase tracking-[0.12em] text-primary/65">
                  <span>Mulai {s.startingPrice}</span>
                  <span className="group-hover:text-primary">Detail →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

function ServiceDetail({ service, category }) {
  const [active, setActive] = useState(null)
  const faqs = [
    [
      'Berapa waktu pengerjaannya?',
      `Estimasi umum untuk ${service.title} berkisar ${service.timeline || 'sesuai cakupan'}. Kami selalu memberikan jadwal detail di awal konsultasi dan update progress secara berkala.`,
    ],
    [
      'Apakah biayanya bisa menyesuaikan budget?',
      'Ya, kami menawarkan paket mulai dari yang esensial hingga full-featured sesuai kebutuhan dan skala bisnis Anda.',
    ],
    [
      'Apakah ada garansi?',
      'Ya, semua proyek mendapatkan masa garansi perbaikan serta dukungan maintenance opsional setelah serah terima.',
    ],
    [
      'Bagaimana proses pembayarannya?',
      'Pembayaran bertahap (DP, progress, dan pelunasan) dengan transparansi penuh di setiap milestone.',
    ],
  ]

  return (
    <div>
      <title>{`${service.title} — ${category.title} · Xora`}</title>
      <meta name="description" content={service.description} />

      <section data-nav-theme="dark" className="bg-primary py-14 text-cream sm:py-20">
        <div className="editorial-wrap">
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-cream/60">
            <Link to="/layanan" className="suki-link hover:text-cream">Layanan</Link>
            <span aria-hidden="true">/</span>
            <Link to={`/layanan/${category.slug}`} className="suki-link hover:text-cream">{category.title}</Link>
          </nav>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <RevealHeading
                as="h1"
                lines={[service.title]}
                className="text-4xl font-medium leading-[1.04] tracking-[-0.035em] text-cream sm:text-5xl lg:text-[3.75rem]"
              />
              <div className="mt-6 flex flex-wrap gap-2.5">
                {['Fast Response', 'Garansi', 'Transparan'].map((tag) => (
                  <PixelTag key={tag} dark>{tag}</PixelTag>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-cream/80 lg:ml-auto lg:max-w-md">
                {service.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section data-nav-theme="light" className="bg-cream py-16 sm:py-20">
        <div className="editorial-wrap">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="border-t border-primary/15 pt-6">
                <SectionKicker index="01">Cakupan Layanan</SectionKicker>
                <h2 className="text-2xl font-medium tracking-[-0.025em] text-primary sm:text-3xl">
                  Apa yang Anda dapatkan
                </h2>
                <div className="mt-7 divide-y divide-primary/12 border-y border-primary/12">
                  {service.features.map((f, idx) => (
                    <div key={f} className="flex items-center gap-4 py-3.5">
                      <span className="font-mono text-[11px] text-primary/45">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="grid h-5 w-5 shrink-0 place-items-center bg-primary/10 text-primary">
                        <Icon name="check" className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-sm leading-relaxed text-primary sm:text-base">{f}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <Link
                    to={`/kontak?layanan=${encodeURIComponent(`${category.title} — ${service.title}`)}`}
                    className="group inline-flex items-center gap-3 border border-primary bg-primary px-7 py-3.5 text-sm font-medium text-cream transition-colors duration-300 hover:bg-primary-deep hover:border-primary-deep"
                  >
                    <span>Pesan Layanan Ini</span>
                    <PixelArrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                  <Link
                    to="/portofolio"
                    className="suki-link pb-1 font-mono text-xs uppercase tracking-[0.14em] text-primary"
                  >
                    Lihat Portofolio
                  </Link>
                </div>
              </div>

              <div className="mt-14 border-t border-primary/15 pt-6">
                <SectionKicker index="02">FAQ</SectionKicker>
                <h2 className="text-2xl font-medium tracking-[-0.025em] text-primary">
                  Pertanyaan umum
                </h2>
                <div className="mt-6 divide-y divide-primary/12 border-y border-primary/12">
                  {faqs.map((faq, i) => {
                    const isOpen = active === i
                    const panelId = `faq-panel-${i}`
                    return (
                      <div key={faq[0]}>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          className="flex w-full items-center justify-between gap-4 py-4 text-left text-base font-medium text-primary transition-colors hover:text-primary/80"
                          onClick={() => setActive(isOpen ? null : i)}
                        >
                          <span>{faq[0]}</span>
                          <motion.span
                            aria-hidden="true"
                            animate={{ rotate: isOpen ? 45 : 0 }}
                            transition={{ duration: 0.3, ease: EASE }}
                            className="font-mono text-xl font-light text-primary/60"
                          >
                            +
                          </motion.span>
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              id={panelId}
                              key="answer"
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.35, ease: EASE }}
                              className="overflow-hidden"
                            >
                              <p className="pb-5 text-sm leading-relaxed text-primary/70">{faq[1]}</p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-24 space-y-8">
                <div className="bg-primary p-7 text-cream">
                  <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-pixel">
                    <span className="h-1.5 w-1.5 bg-pixel" />
                    Mulai dari
                  </p>
                  <p className="mt-4 text-4xl font-medium tracking-[-0.035em]">{service.startingPrice || 'Rp 1,5jt'}</p>
                  {service.timeline && (
                    <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-cream/70">
                      Estimasi: {service.timeline}
                    </p>
                  )}
                  <p className="mt-3 text-sm leading-relaxed text-cream/75">
                    Biaya menyesuaikan cakupan fitur. Diskusi &amp; estimasi awal gratis tanpa komitmen.
                  </p>
                  <Link
                    to={`/kontak?layanan=${encodeURIComponent(`${category.title} — ${service.title}`)}`}
                    className="mt-6 block border border-cream bg-cream py-3 text-center text-sm font-medium text-primary transition-colors duration-300 hover:bg-cream/90"
                  >
                    Minta Estimasi Gratis
                  </Link>
                </div>

                <div className="border-t border-primary/15 pt-5">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary/55">
                    Layanan di {category.title}
                  </h3>
                  <ul className="mt-4 divide-y divide-primary/10 border-t border-primary/10 text-sm">
                    {category.services.map((s) => (
                      <li key={s.slug}>
                        <Link
                          to={`/layanan/${category.slug}/${s.slug}`}
                          className={`flex items-center justify-between py-2.5 transition-colors ${
                            s.slug === service.slug
                              ? 'font-medium text-primary'
                              : 'text-primary/60 hover:text-primary'
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            {s.slug === service.slug && <span className="h-1.5 w-1.5 bg-primary" />}
                            {s.title}
                          </span>
                          <PixelArrow className="h-3 w-3 opacity-50" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  )
}
