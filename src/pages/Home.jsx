import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Hero from '../components/motion/Hero'
import RevealHeading from '../components/motion/RevealHeading'
import { Reveal } from '../components/motion/Reveal'
import { EASE } from '../components/motion/constants'
import { SectionKicker, ArrowLink, Marquee, PixelTag } from '../components/ui/Button.jsx'
import PixelArrow from '../components/ui/PixelArrow'
import Magnetic from '../components/ui/Magnetic'
import EditorialPhoto from '../components/ui/EditorialPhoto'
import PortfolioVisual from '../components/ui/PortfolioVisual'
import ChapterRail from '../components/ui/ChapterRail'
import ScrambledText from '../components/reactbits/ScrambledText'
import { services } from '../data/services'
import { portfolio } from '../data/portfolio'
import { testimonials, processSteps, marqueeTags } from '../data/content'
import { storyChapters } from '../data/story'
import { site, getWhatsAppUrl } from '../data/site'

const HOME_CHAPTERS = [
  { id: 'prolog', code: '00', label: 'Beranda' },
  { id: 'bab-01', code: '01', label: 'Latar Belakang' },
  { id: 'bab-02', code: '02', label: 'Filosofi' },
  { id: 'bab-03', code: '03', label: 'Layanan' },
  { id: 'bab-04', code: '04', label: 'Proses' },
  { id: 'bab-05', code: '05', label: 'Karya' },
  { id: 'bab-06', code: '06', label: 'Klien' },
  { id: 'epilog', code: '07', label: 'Mulai' },
]

const stepDeliverables = [
  'Dokumen brief, arsitektur & estimasi transparan',
  'Wireframe interaktif & desain visual sesuai brand',
  'Implementasi kode bersih, responsif & uji QA',
  'Deploy produksi, pelatihan admin & garansi',
]

export default function HomePage() {
  return (
    <div>
      <title>Xora — Website &amp; Aplikasi Development</title>
      <meta
        name="description"
        content="Xora — penyedia jasa pengembangan website, aplikasi mobile/web, dan solusi IT untuk bisnis, instansi, sekolah, hingga pemerintah."
      />
      <ChapterRail chapters={HOME_CHAPTERS} />
      <Hero />
      <ServicesMarquee />
      <OriginChapter />
      <PhilosophyChapter />
      <ManifestoInterlude />
      <ServicesChapter />
      <ProcessChapter />
      <PortfolioChapter />
      <TestimonialsChapter />
      <CTASection />
    </div>
  )
}

function ServicesMarquee() {
  return (
    <div data-nav-theme="light" className="marquee-paused marquee-fade bg-cream py-6">
      <Marquee items={marqueeTags} />
    </div>
  )
}

/* BAB 01: Teks di Kiri — Foto Editorial di Kanan */
function OriginChapter() {
  const { origin } = storyChapters

  return (
    <section id="bab-01" data-nav-theme="light" className="bg-cream py-24 sm:py-32">
      <div className="editorial-wrap">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-20">
          <div className="lg:col-span-6">
            <SectionKicker index={`BAB ${origin.index}`}>{origin.kicker}</SectionKicker>
            <RevealHeading lines={origin.titleLines} className="type-title text-primary" />

            <Reveal delay={0.08}>
              <p className="type-sub mt-8 font-normal text-primary">
                {origin.lead}
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="type-body mt-6 space-y-5 text-primary/70">
                {origin.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>

            {/* Fakta ringkas dipisahkan ruang lapang tanpa garis kurung */}
            <div className="mt-12 grid grid-cols-3 gap-6">
              {origin.highlights.map((h) => (
                <div key={h.label} className="group">
                  <p className="type-label text-primary/50">{h.label}</p>
                  <p className="type-sub mt-2 text-primary transition-transform duration-300 group-hover:translate-x-1">
                    {h.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <ArrowLink to="/tentang">Baca cerita lengkap Xora</ArrowLink>
            </div>
          </div>

          <div className="lg:col-span-6">
            <EditorialPhoto
              src={origin.photo.image}
              alt={origin.photo.alt}
              figure={origin.photo.figure}
              aspect={origin.photo.aspect}
              tone={origin.photo.tone}
              photoHint={origin.photo.photoHint}
              caption={origin.photo.caption}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

/* BAB 02: Foto Editorial di Kiri — Teks & Filosofi di Kanan */
function PhilosophyChapter() {
  const { philosophy } = storyChapters

  return (
    <section id="bab-02" data-nav-theme="dark" className="bg-primary py-24 text-cream sm:py-32">
      <div className="editorial-wrap">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-20">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <EditorialPhoto
              src={philosophy.photo.image}
              alt={philosophy.photo.alt}
              figure={philosophy.photo.figure}
              aspect={philosophy.photo.aspect}
              tone={philosophy.photo.tone}
              photoHint={philosophy.photo.photoHint}
              caption={philosophy.photo.caption}
              dark
            />
          </div>

          <div className="order-1 lg:order-2 lg:col-span-7">
            <SectionKicker index={`BAB ${philosophy.index}`} dark>
              {philosophy.kicker}
            </SectionKicker>
            <RevealHeading lines={philosophy.titleLines} className="type-title text-cream" />

            <Reveal delay={0.08}>
              <p className="type-sub mt-8 font-normal text-cream/90">
                {philosophy.lead}
              </p>
              <p className="type-body mt-5 text-cream/70">
                {philosophy.paragraphs[0]}
              </p>
            </Reveal>

            {/* Prinsip kerja dipisahkan jarak vertikal lega tanpa garis-garis pemisah */}
            <div className="mt-12 space-y-8">
              {philosophy.principles.map((item, idx) => (
                <Reveal key={item.num} delay={0.06 * idx} y={16}>
                  <div className="group grid gap-2 transition-colors duration-300 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                    <span className="type-label text-pixel transition-transform duration-300 group-hover:translate-x-1 sm:col-span-2">
                      {item.num}
                    </span>
                    <div className="sm:col-span-10">
                      <h3 className="type-sub text-cream transition-transform duration-300 group-hover:translate-x-1">
                        {item.title}
                      </h3>
                      <p className="type-body mt-2 text-cream/70 transition-colors duration-300 group-hover:text-cream/85">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* INTERLUDE VISUAL LEBAR */
function ManifestoInterlude() {
  const { interlude } = storyChapters

  return (
    <section data-nav-theme="light" className="bg-cream py-24 sm:py-32">
      <div className="editorial-wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-3">
            <p className="type-label inline-flex items-center gap-2 text-primary/55">
              <span className="h-1.5 w-1.5 bg-primary" />
              {interlude.meta}
            </p>
          </div>
          <div className="lg:col-span-9">
            <Reveal y={20}>
              <ScrambledText
                as="blockquote"
                effect="lift"
                radius={130}
                strength={0.45}
                trail={0.75}
                intro={false}
                clickBurst={false}
                className="type-title text-primary"
              >
                {interlude.quote}
              </ScrambledText>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 sm:mt-16">
          <EditorialPhoto
            src={interlude.image}
            alt={interlude.alt}
            figure={interlude.figure}
            aspect={interlude.aspect}
            tone={interlude.tone}
            photoHint={interlude.photoHint}
            caption={interlude.caption}
            parallaxOffset={44}
          />
        </div>
      </div>
    </section>
  )
}

/* BAB 03: Layanan Interaktif per Kategori — Tab Visual + Foto Khusus + Kartu Layanan Tegas */
function ServicesChapter() {
  const { servicesStory } = storyChapters
  const categoryList = Object.values(services)
  const [activeSlug, setActiveSlug] = useState(categoryList[0].slug)
  const activeCategory = services[activeSlug] || categoryList[0]

  return (
    <section id="bab-03" data-nav-theme="light" className="bg-cream pb-28 pt-12 sm:pb-36 sm:pt-16">
      <div className="editorial-wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionKicker index={`BAB ${servicesStory.index}`}>
              {servicesStory.kicker}
            </SectionKicker>
            <RevealHeading lines={servicesStory.titleLines} className="type-title text-primary" />
          </div>
          <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:items-end lg:text-right">
            <p className="type-body max-w-md text-primary/70">
              {servicesStory.description}
            </p>
            <ArrowLink to="/layanan">Jelajahi semua 25 layanan</ArrowLink>
          </div>
        </div>

        {/* 3 Pemilih Kategori yang Jelas & Kontras */}
        <div
          role="tablist"
          aria-label="Kategori layanan Xora"
          className="mt-12 grid gap-4 md:grid-cols-3"
        >
          {categoryList.map((cat) => {
            const isActive = cat.slug === activeCategory.slug
            return (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveSlug(cat.slug)}
                className={`group flex flex-col items-start justify-between p-6 text-left transition-colors duration-300 ${
                  isActive
                    ? 'bg-primary text-cream'
                    : 'bg-[#F2F5FB] text-primary hover:bg-[#E6ECF8]'
                }`}
              >
                <div className="type-label flex w-full items-center justify-between">
                  <span className="inline-flex items-center gap-2">
                    <span
                      className={`h-1.5 w-1.5 ${
                        isActive ? 'bg-pixel' : 'bg-primary/40 group-hover:bg-primary'
                      }`}
                    />
                    {cat.index} · {cat.kicker}
                  </span>
                  <span className={isActive ? 'text-pixel' : 'text-primary/50'}>
                    {cat.services.length} layanan
                  </span>
                </div>
                <span className="type-sub mt-4 block">{cat.title}</span>
              </button>
            )
          })}
        </div>

        {/* Panel Isi Kategori Aktif: Foto Kiri + Kartu Sub-Layanan Tegas di Kanan */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.slug}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12"
          >
            {/* Kiri: Foto Kategori + Deskripsi */}
            <div className="lg:col-span-5">
              <EditorialPhoto
                src={activeCategory.image}
                alt={activeCategory.imageAlt}
                figure={activeCategory.figure}
                aspect="landscape"
                tone="cobalt"
                caption={activeCategory.imageCaption}
                parallaxOffset={22}
              />
              <p className="type-body mt-6 text-primary/75">
                {activeCategory.description}
              </p>
              <div className="mt-7">
                <Link
                  to={`/layanan/${activeCategory.slug}`}
                  style={{ '--btn-fill': '#020F2C' }}
                  className="suki-btn type-body group inline-flex items-center gap-3 border border-primary bg-primary px-6 py-3 font-medium text-cream transition-colors duration-300 hover:border-primary-deep"
                >
                  <span>Semua {activeCategory.title}</span>
                  <PixelArrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Kanan: Kartu Sub-Layanan dengan Permukaan Tonal Jelas */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {activeCategory.services.slice(0, 6).map((sub, idx) => (
                <Link
                  key={sub.slug}
                  to={`/layanan/${activeCategory.slug}/${sub.slug}`}
                  className="group flex flex-col justify-between bg-[#F2F5FB] p-6 text-primary transition-colors duration-300 hover:bg-primary hover:text-cream"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="type-label bg-primary/[0.08] px-2.5 py-1 text-primary transition-colors duration-300 group-hover:bg-cream/15 group-hover:text-pixel">
                        {String(idx + 1).padStart(2, '0')} · {sub.tag}
                      </span>
                      <PixelArrow className="h-3.5 w-3.5 text-primary/45 transition-all duration-300 group-hover:translate-x-1 group-hover:text-pixel" />
                    </div>
                    <h3 className="type-sub mt-5">{sub.title}</h3>
                    <p className="type-body mt-2 text-primary/70 transition-colors duration-300 group-hover:text-cream/80">
                      {sub.short}
                    </p>
                  </div>
                  <div className="type-label mt-6 flex items-center justify-between text-primary/60 transition-colors duration-300 group-hover:text-cream/80">
                    <span>Mulai {sub.startingPrice}</span>
                    <span>{sub.timeline}</span>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

/* BAB 04: Alur 4 Tahap di Kiri — Foto Sticky Editorial di Kanan */
function ProcessChapter() {
  const { processStory } = storyChapters

  return (
    <section id="bab-04" data-nav-theme="dark" className="bg-primary py-24 text-cream sm:py-32">
      <div className="editorial-wrap">
        <div className="grid gap-16 lg:grid-cols-12 lg:items-start lg:gap-20">
          <div className="lg:col-span-7">
            <SectionKicker index={`BAB ${processStory.index}`} dark>
              {processStory.kicker}
            </SectionKicker>
            <RevealHeading lines={processStory.titleLines} className="type-title text-cream" />
            <p className="type-body mt-6 max-w-xl text-cream/75">
              {processStory.description}
            </p>

            {/* 4 Tahap dipisahkan spasi yang lapang, tanpa garis pemisah */}
            <div className="mt-14 space-y-12">
              {processSteps.map((step, idx) => (
                <Reveal key={step.step} delay={0.05 * idx} y={16}>
                  <div className="group grid gap-3 sm:grid-cols-12 sm:items-start sm:gap-6">
                    <div className="type-label flex items-center gap-2.5 pt-1 text-pixel sm:col-span-3">
                      <span className="h-1.5 w-1.5 bg-pixel transition-transform duration-300 group-hover:scale-150" />
                      Tahap {step.step}
                    </div>
                    <div className="sm:col-span-9">
                      <h3 className="type-sub text-cream transition-transform duration-300 group-hover:translate-x-1">
                        {step.title}
                      </h3>
                      <p className="type-body mt-2.5 text-cream/75">
                        {step.description}
                      </p>
                      <p className="type-label mt-4 text-cream/50 transition-colors duration-300 group-hover:text-pixel/90">
                        Output — {stepDeliverables[idx]}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <EditorialPhoto
              src={processStory.photo.image}
              alt={processStory.photo.alt}
              figure={processStory.photo.figure}
              aspect={processStory.photo.aspect}
              tone={processStory.photo.tone}
              photoHint={processStory.photo.photoHint}
              caption={processStory.photo.caption}
              dark
              parallaxOffset={28}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

/* BAB 05: Karya Pilihan Bergantian Kiri–Kanan */
function PortfolioChapter() {
  const featured = portfolio.slice(0, 4)

  return (
    <section id="bab-05" data-nav-theme="light" className="bg-cream py-24 sm:py-32">
      <div className="editorial-wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionKicker index="BAB 05">Karya Pilihan</SectionKicker>
            <RevealHeading
              lines={['Setiap proyek membawa', 'cerita dan dampaknya']}
              className="type-title text-primary"
            />
          </div>
          <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:items-end lg:text-right">
            <p className="type-body max-w-md text-primary/70">
              Beberapa proyek yang telah kami bantu dari tahap masalah awal hingga memberi hasil
              nyata di lapangan.
            </p>
            <ArrowLink to="/portofolio">Semua {portfolio.length} studi kasus</ArrowLink>
          </div>
        </div>

        {/* Setiap proyek dipisahkan ruang vertikal lega tanpa garis */}
        <div className="mt-20 space-y-24 sm:mt-24 sm:space-y-32">
          {featured.map((item, idx) => {
            const reversed = idx % 2 === 1
            return (
              <Reveal key={item.id} y={22}>
                <article className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
                  <div className={`${reversed ? 'lg:order-2' : 'lg:order-1'} lg:col-span-7`}>
                    <Link
                      to={`/portofolio?project=${item.id}`}
                      className="group block overflow-hidden"
                    >
                      <div className="aspect-[16/10] w-full">
                        <PortfolioVisual item={item} />
                      </div>
                    </Link>
                    <div className="type-label mt-4 flex items-center justify-between text-primary/50">
                      <span>{item.client}</span>
                      <span>Case 0{idx + 1} · {item.year}</span>
                    </div>
                  </div>

                  <div className={`${reversed ? 'lg:order-1' : 'lg:order-2'} lg:col-span-5`}>
                    <p className="type-label text-primary/55">
                      0{idx + 1} · {item.categoryLabel}
                    </p>
                    <Link to={`/portofolio?project=${item.id}`} className="group/title mt-3 block">
                      <h3 className="type-title text-primary transition-transform duration-300 group-hover/title:translate-x-1">
                        {item.title}
                      </h3>
                    </Link>
                    <p className="type-label mt-4 inline-block bg-primary/[0.06] px-3 py-1.5 normal-case tracking-[0.02em] text-primary">
                      {item.impact}
                    </p>
                    <p className="type-body mt-6 text-primary/75">
                      {item.description}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <PixelTag key={tag}>{tag}</PixelTag>
                      ))}
                    </div>
                    <div className="mt-8 flex flex-wrap items-center gap-6">
                      <ArrowLink to={`/portofolio?project=${item.id}`}>
                        Buka studi kasus
                      </ArrowLink>
                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="type-label suki-link pb-1 text-primary/70 hover:text-primary"
                        >
                          Kunjungi Live ↗
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* BAB 06: Suara Klien + Foto Budaya Kerja */
function TestimonialsChapter() {
  const { culturePhoto } = storyChapters

  return (
    <section id="bab-06" data-nav-theme="light" className="bg-cream pb-28 pt-12 sm:pb-36 sm:pt-16">
      <div className="editorial-wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionKicker index="BAB 06">Suara Klien</SectionKicker>
            <RevealHeading
              lines={['Cerita mereka yang', 'tumbuh bersama Xora']}
              className="type-title text-primary"
            />
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="type-body max-w-md text-primary/70 lg:ml-auto">
              Dari pemilik usaha kopi, kepala sekolah, hingga perangkat desa — kolaborasi yang
              terbangun selalu berlanjut jangka panjang.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* 4 testimoni dipisahkan oleh ruang lega tanpa kotak/garis */}
          <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-7">
            {testimonials.map((t, idx) => (
              <Reveal key={t.name} delay={0.05 * idx} y={16}>
                <figure className="group flex h-full flex-col justify-between">
                  <div>
                    <span className="type-label text-primary/45 transition-colors duration-300 group-hover:text-primary/75">
                      0{idx + 1} · {t.role}
                    </span>
                    <blockquote className="type-body mt-4 text-primary">
                      “{t.quote}”
                    </blockquote>
                  </div>
                  <figcaption className="mt-6 flex items-center justify-between">
                    <span className="type-body font-medium text-primary transition-transform duration-300 group-hover:translate-x-0.5">
                      {t.name}
                    </span>
                    <span className="type-label text-primary/45" aria-label="Rating 5 dari 5">
                      ★★★★★
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <div className="lg:col-span-5">
            <EditorialPhoto
              src={culturePhoto.image}
              alt={culturePhoto.alt}
              figure={culturePhoto.figure}
              aspect={culturePhoto.aspect}
              tone={culturePhoto.tone}
              photoHint={culturePhoto.photoHint}
              caption={culturePhoto.caption}
              parallaxOffset={26}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

/* EPILOG: Penutup Cerita & Undangan Kolaborasi */
function CTASection() {
  return (
    <section id="epilog" data-nav-theme="dark" className="bg-primary py-24 text-cream sm:py-32">
      <div className="editorial-wrap">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-7">
            <SectionKicker index="EPILOG" dark>Mulai Bab Baru</SectionKicker>
            <RevealHeading
              lines={['Punya ide? Mari kita', 'tulis bab berikutnya bersama.']}
              className="type-title text-cream"
            />
            <p className="type-body mt-6 max-w-xl text-cream/75">
              Konsultasi gratis tanpa komitmen. Ceritakan kebutuhan Anda, kami bantu susun
              arsitektur, timeline, dan estimasi biayanya.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Magnetic strength={0.14} radius={110}>
                <Link
                  to="/kontak"
                  style={{ '--btn-fill': '#020F2C' }}
                  className="suki-btn type-body group inline-flex items-center gap-3 border border-cream bg-cream px-7 py-3.5 font-medium text-primary transition-colors duration-300 hover:border-primary-deep hover:text-cream"
                >
                  <span>Mulai Proyek</span>
                  <PixelArrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Magnetic>
              <Magnetic strength={0.12} radius={100}>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ '--btn-fill': '#FFFCFB' }}
                  className="suki-btn type-body inline-flex items-center border border-cream/35 px-6 py-3.5 font-medium text-cream transition-colors duration-300 hover:border-cream hover:text-primary"
                >
                  WhatsApp Kami ↗
                </a>
              </Magnetic>
            </div>
          </div>

          <div className="bg-primary-deep/40 p-8 sm:p-10 lg:col-span-5">
            <p className="type-label text-pixel">Kontak Cepat</p>
            <dl className="type-body mt-7 space-y-5">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="type-label text-cream/55">Email</dt>
                <dd>
                  <a href={`mailto:${site.email}`} className="suki-link font-medium text-cream">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="type-label text-cream/55">WhatsApp</dt>
                <dd>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="suki-link font-medium text-cream"
                  >
                    {site.whatsappDisplay}
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="type-label text-cream/55">Respon</dt>
                <dd className="text-cream/85">Maksimal 1×24 jam</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="type-label text-cream/55">Estimasi</dt>
                <dd className="text-pixel">Gratis tanpa komitmen</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
