import { useState } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import RevealHeading from '../components/motion/RevealHeading'
import { SectionKicker, PixelTag } from '../components/ui/Button.jsx'
import EditorialPhoto from '../components/ui/EditorialPhoto'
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

      <section data-nav-theme="dark" className="bg-primary py-16 text-cream sm:py-24">
        <div className="editorial-wrap">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-6">
              <SectionKicker index={`KATEGORI ${category.index}`} dark>
                {category.kicker}
              </SectionKicker>
              <RevealHeading as="h1" lines={[category.title]} className="type-display text-cream" />
              <p className="type-body mt-5 max-w-xl text-cream/80">
                {category.description}
              </p>
              <p className="type-label mt-6 text-pixel">
                {category.services.length} jenis layanan tersedia
              </p>
            </div>
            <div className="lg:col-span-6">
              <EditorialPhoto
                src={category.image}
                alt={category.imageAlt}
                figure={category.figure}
                aspect="landscape"
                tone="deep"
                caption={category.imageCaption}
                dark
                parallaxOffset={22}
              />
            </div>
          </div>
        </div>
      </section>

      <section data-nav-theme="light" className="bg-cream py-20 sm:py-24">
        <div className="editorial-wrap">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {category.services.map((s, idx) => (
              <Link
                key={s.slug}
                to={`/layanan/${category.slug}/${s.slug}`}
                className="group flex flex-col justify-between bg-[#F2F5FB] p-6 text-primary transition-colors duration-300 hover:bg-primary hover:text-cream"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="type-label bg-primary/[0.08] px-2.5 py-1 text-primary transition-colors duration-300 group-hover:bg-cream/15 group-hover:text-pixel">
                      {String(idx + 1).padStart(2, '0')} · {s.tag}
                    </span>
                    <PixelArrow className="h-3.5 w-3.5 text-primary/45 transition-all duration-300 group-hover:translate-x-1 group-hover:text-pixel" />
                  </div>
                  <h2 className="type-sub mt-5">{s.title}</h2>
                  <p className="type-body mt-2.5 text-primary/70 transition-colors duration-300 group-hover:text-cream/80">
                    {s.short}
                  </p>
                </div>
                <div className="type-label mt-7 flex items-center justify-between text-primary/60 transition-colors duration-300 group-hover:text-cream/80">
                  <span>Mulai {s.startingPrice}</span>
                  <span>{s.timeline}</span>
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

      <section data-nav-theme="dark" className="bg-primary py-16 text-cream sm:py-24">
        <div className="editorial-wrap">
          <nav aria-label="Breadcrumb" className="type-label mb-6 flex flex-wrap items-center gap-2 text-cream/60">
            <Link to="/layanan" className="suki-link hover:text-cream">Layanan</Link>
            <span aria-hidden="true">/</span>
            <Link to={`/layanan/${category.slug}`} className="suki-link hover:text-cream">{category.title}</Link>
          </nav>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <RevealHeading as="h1" lines={[service.title]} className="type-display text-cream" />
              <div className="mt-7 flex flex-wrap gap-2.5">
                {['Fast Response', 'Garansi', 'Transparan'].map((tag) => (
                  <PixelTag key={tag} dark>{tag}</PixelTag>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <p className="type-body text-cream/80 lg:ml-auto lg:max-w-md">
                {service.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section data-nav-theme="light" className="bg-cream py-20 sm:py-24">
        <div className="editorial-wrap">
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div>
                <SectionKicker index="01">Cakupan Layanan</SectionKicker>
                <h2 className="type-title text-primary">Apa yang Anda dapatkan</h2>
                <div className="mt-8 space-y-4">
                  {service.features.map((f, idx) => (
                    <div key={f} className="flex items-center gap-4">
                      <span className="type-label text-primary/45">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="grid h-5 w-5 shrink-0 place-items-center bg-primary/10 text-primary">
                        <Icon name="check" className="h-3.5 w-3.5" />
                      </span>
                      <span className="type-body text-primary">{f}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-6">
                  <Link
                    to={`/kontak?layanan=${encodeURIComponent(`${category.title} — ${service.title}`)}`}
                    style={{ '--btn-fill': '#020F2C' }}
                    className="suki-btn type-body group inline-flex items-center gap-3 border border-primary bg-primary px-7 py-3.5 font-medium text-cream transition-colors duration-300 hover:border-primary-deep"
                  >
                    <span>Pesan Layanan Ini</span>
                    <PixelArrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                  <Link to="/portofolio" className="type-label suki-link pb-1 text-primary">
                    Lihat Portofolio
                  </Link>
                </div>
              </div>

              <div className="mt-20">
                <SectionKicker index="02">FAQ</SectionKicker>
                <h2 className="type-title text-primary">Pertanyaan umum</h2>
                <div className="mt-8 space-y-3">
                  {faqs.map((faq, i) => {
                    const isOpen = active === i
                    const panelId = `faq-panel-${i}`
                    return (
                      <div key={faq[0]} className="bg-primary/[0.03] px-5 transition-colors hover:bg-primary/[0.05]">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          className="type-body flex w-full items-center justify-between gap-4 py-4 text-left font-medium text-primary"
                          onClick={() => setActive(isOpen ? null : i)}
                        >
                          <span>{faq[0]}</span>
                          <motion.span
                            aria-hidden="true"
                            animate={{ rotate: isOpen ? 45 : 0 }}
                            transition={{ duration: 0.3, ease: EASE }}
                            className="type-sub font-light text-primary/60"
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
                              <p className="type-body pb-5 text-primary/70">{faq[1]}</p>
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
              <div className="sticky top-28 space-y-10">
                <div className="bg-primary p-8 text-cream">
                  <p className="type-label inline-flex items-center gap-2 text-pixel">
                    <span className="h-1.5 w-1.5 bg-pixel" />
                    Mulai dari
                  </p>
                  <p className="type-display mt-4 text-cream">{service.startingPrice || 'Rp 1,5jt'}</p>
                  {service.timeline && (
                    <p className="type-label mt-3 text-cream/70">Estimasi: {service.timeline}</p>
                  )}
                  <p className="type-body mt-4 text-cream/75">
                    Biaya menyesuaikan cakupan fitur. Diskusi &amp; estimasi awal gratis tanpa komitmen.
                  </p>
                  <Link
                    to={`/kontak?layanan=${encodeURIComponent(`${category.title} — ${service.title}`)}`}
                    style={{ '--btn-fill': '#020F2C' }}
                    className="suki-btn type-body mt-7 block border border-cream bg-cream py-3.5 text-center font-medium text-primary transition-colors duration-300 hover:border-primary-deep hover:text-cream"
                  >
                    Minta Estimasi Gratis
                  </Link>
                </div>

                <div>
                  <h3 className="type-label text-primary/55">Layanan di {category.title}</h3>
                  <ul className="type-body mt-5 space-y-2.5">
                    {category.services.map((s) => (
                      <li key={s.slug}>
                        <Link
                          to={`/layanan/${category.slug}/${s.slug}`}
                          className={`flex items-center justify-between py-1 transition-colors ${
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
