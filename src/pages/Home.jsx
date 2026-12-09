import { Link } from 'react-router-dom'
import Hero from '../components/motion/Hero'
import RevealHeading from '../components/motion/RevealHeading'
import { Reveal } from '../components/motion/Reveal'
import { SectionKicker, ArrowLink, Marquee, PixelTag } from '../components/ui/Button.jsx'
import PixelArrow from '../components/ui/PixelArrow'
import EditorialPhoto from '../components/ui/EditorialPhoto'
import PortfolioVisual from '../components/ui/PortfolioVisual'
import { services } from '../data/services'
import { portfolio } from '../data/portfolio'
import { testimonials, processSteps, marqueeTags } from '../data/content'
import { storyChapters } from '../data/story'
import { site, getWhatsAppUrl } from '../data/site'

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
    <div data-nav-theme="light" className="marquee-paused marquee-fade border-b border-primary/12 bg-cream py-4">
      <Marquee items={marqueeTags} />
    </div>
  )
}

/* BAB 01: Teks di Kiri — Foto Editorial di Kanan */
function OriginChapter() {
  const { origin } = storyChapters

  return (
    <section data-nav-theme="light" className="bg-cream py-24 sm:py-32">
      <div className="editorial-wrap">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Kolom Kiri: Cerita Latar Belakang Xora */}
          <div className="lg:col-span-6">
            <SectionKicker index={`BAB ${origin.index}`}>{origin.kicker}</SectionKicker>
            <RevealHeading
              lines={origin.titleLines}
              className="text-3xl font-medium leading-[1.04] tracking-[-0.03em] text-primary sm:text-5xl"
            />
            <Reveal delay={0.08}>
              <p className="mt-7 text-lg leading-relaxed text-primary sm:text-xl">
                {origin.lead}
              </p>
            </Reveal>
            <Reveal delay={0.14}>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-primary/70 sm:text-base">
                {origin.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>

            <div className="mt-10 grid grid-cols-3 gap-4 border-y border-primary/12 py-5">
              {origin.highlights.map((h) => (
                <div key={h.label}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary/50">
                    {h.label}
                  </p>
                  <p className="mt-1.5 text-base font-medium text-primary sm:text-lg">{h.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <ArrowLink to="/tentang">Baca cerita lengkap Xora</ArrowLink>
            </div>
          </div>

          {/* Kolom Kanan: Foto Editorial Parallax */}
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
    <section data-nav-theme="dark" className="bg-primary py-24 text-cream sm:py-32">
      <div className="editorial-wrap">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Kolom Kiri: Foto Editorial Parallax */}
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

          {/* Kolom Kanan: Narasi & 3 Prinsip Kerja */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <SectionKicker index={`BAB ${philosophy.index}`} dark>
              {philosophy.kicker}
            </SectionKicker>
            <RevealHeading
              lines={philosophy.titleLines}
              className="text-3xl font-medium leading-[1.04] tracking-[-0.03em] text-cream sm:text-5xl"
            />
            <Reveal delay={0.08}>
              <p className="mt-6 text-lg leading-relaxed text-cream/90 sm:text-xl">
                {philosophy.lead}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-cream/70 sm:text-base">
                {philosophy.paragraphs[0]}
              </p>
            </Reveal>

            <div className="mt-10 divide-y divide-cream/15 border-y border-cream/15">
              {philosophy.principles.map((item) => (
                <div
                  key={item.num}
                  className="grid gap-2 py-6 transition-colors duration-300 hover:bg-cream/[0.03] sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <span className="font-mono text-xs tracking-[0.18em] text-pixel sm:col-span-2">
                    {item.num}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="text-lg font-medium tracking-[-0.02em] text-cream sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-cream/70">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* INTERLUDE VISUAL LEBAR: Jeda Sinematik ala Editorial SUKI */
function ManifestoInterlude() {
  const { interlude } = storyChapters

  return (
    <section data-nav-theme="light" className="border-b border-primary/12 bg-cream py-20 sm:py-28">
      <div className="editorial-wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-3">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-primary/55">
              <span className="h-1.5 w-1.5 bg-primary" />
              {interlude.meta}
            </p>
          </div>
          <div className="lg:col-span-9">
            <Reveal>
              <blockquote className="text-2xl font-medium leading-[1.2] tracking-[-0.025em] text-primary sm:text-4xl">
                {interlude.quote}
              </blockquote>
            </Reveal>
          </div>
        </div>

        <div className="mt-12 sm:mt-14">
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

/* BAB 03: Sticky Narasi + Foto di Kiri — Katalog Layanan Mengalir di Kanan */
function ServicesChapter() {
  const { servicesStory } = storyChapters
  const categoryList = Object.values(services)

  return (
    <section data-nav-theme="light" className="bg-cream py-24 sm:py-32">
      <div className="editorial-wrap">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
          {/* Kolom Kiri Sticky: menjaga ritme scroll terasa panjang & tenang */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <SectionKicker index={`BAB ${servicesStory.index}`}>
              {servicesStory.kicker}
            </SectionKicker>
            <RevealHeading
              lines={servicesStory.titleLines}
              className="text-3xl font-medium leading-[1.04] tracking-[-0.03em] text-primary sm:text-5xl"
            />
            <p className="mt-5 text-sm leading-relaxed text-primary/70 sm:text-base">
              {servicesStory.description}
            </p>
            <div className="mt-7">
              <ArrowLink to="/layanan">Jelajahi semua 25 layanan</ArrowLink>
            </div>

            <div className="mt-10">
              <EditorialPhoto
                src={servicesStory.photo.image}
                alt={servicesStory.photo.alt}
                figure={servicesStory.photo.figure}
                aspect={servicesStory.photo.aspect}
                tone={servicesStory.photo.tone}
                photoHint={servicesStory.photo.photoHint}
                caption={servicesStory.photo.caption}
                parallaxOffset={24}
              />
            </div>
          </div>

          {/* Kolom Kanan: 3 Kategori Layanan + Sub-layanan lengkap mengalir saat scroll */}
          <div className="divide-y divide-primary/15 border-y border-primary/15 lg:col-span-7">
            {categoryList.map((cat, idx) => (
              <div key={cat.slug} className="py-10 first:pt-0 lg:first:pt-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary/50">
                    0{idx + 1} · {cat.kicker}
                  </span>
                  <span className="font-mono text-[11px] text-primary/55">
                    {cat.services.length} sub-layanan
                  </span>
                </div>

                <Link to={`/layanan/${cat.slug}`} className="group mt-4 flex items-center justify-between gap-4">
                  <h3 className="text-2xl font-medium tracking-[-0.025em] text-primary sm:text-3xl">
                    {cat.title}
                  </h3>
                  <PixelArrow className="h-4 w-4 shrink-0 text-primary/45 transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary" />
                </Link>

                <p className="mt-3 max-w-xl text-sm leading-relaxed text-primary/65 sm:text-base">
                  {cat.description}
                </p>

                <ul className="mt-6 grid divide-y divide-primary/10 border-t border-primary/10 sm:grid-cols-2 sm:gap-x-8">
                  {cat.services.slice(0, 6).map((sub) => (
                    <li key={sub.slug}>
                      <Link
                        to={`/layanan/${cat.slug}/${sub.slug}`}
                        className="group flex items-center justify-between py-3 text-sm text-primary/80 transition-colors hover:text-primary"
                      >
                        <span>{sub.title}</span>
                        <span className="font-mono text-[11px] text-primary/45 group-hover:text-primary">
                          {sub.startingPrice}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <Link
                    to={`/layanan/${cat.slug}`}
                    className="suki-link font-mono text-[11px] uppercase tracking-[0.14em] text-primary"
                  >
                    Lihat semua {cat.title} →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* BAB 04: Alur 4 Tahap di Kiri — Foto Sticky Editorial di Kanan */
function ProcessChapter() {
  const { processStory } = storyChapters

  return (
    <section data-nav-theme="dark" className="bg-primary py-24 text-cream sm:py-32">
      <div className="editorial-wrap">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
          {/* Kolom Kiri: Cerita Proses 4 Babak */}
          <div className="lg:col-span-7">
            <SectionKicker index={`BAB ${processStory.index}`} dark>
              {processStory.kicker}
            </SectionKicker>
            <RevealHeading
              lines={processStory.titleLines}
              className="text-3xl font-medium leading-[1.04] tracking-[-0.03em] text-cream sm:text-5xl"
            />
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-cream/75 sm:text-base">
              {processStory.description}
            </p>

            <div className="mt-12 divide-y divide-cream/15 border-y border-cream/15">
              {processSteps.map((step, idx) => (
                <div
                  key={step.step}
                  className="grid gap-4 py-8 sm:grid-cols-12 sm:items-start sm:gap-6"
                >
                  <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] text-pixel sm:col-span-3">
                    <span className="h-1.5 w-1.5 bg-pixel" />
                    TAHAP {step.step}
                  </div>
                  <div className="sm:col-span-9">
                    <h3 className="text-xl font-medium tracking-[-0.02em] text-cream sm:text-2xl">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-cream/75 sm:text-base">
                      {step.description}
                    </p>
                    <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-cream/55">
                      Output — {stepDeliverables[idx]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Kolom Kanan Sticky: Foto Editorial */}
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

/* BAB 05: Karya Pilihan Bergantian Kiri–Kanan (Editorial Case Study Storytelling) */
function PortfolioChapter() {
  const featured = portfolio.slice(0, 4)

  return (
    <section data-nav-theme="light" className="bg-cream py-24 sm:py-32">
      <div className="editorial-wrap">
        <div className="grid gap-6 border-b border-primary/12 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionKicker index="BAB 05">Karya Pilihan</SectionKicker>
            <RevealHeading
              lines={['Setiap proyek membawa', 'cerita dan dampaknya']}
              className="text-3xl font-medium leading-[1.04] tracking-[-0.03em] text-primary sm:text-5xl"
            />
          </div>
          <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end lg:text-right">
            <p className="max-w-md text-sm leading-relaxed text-primary/70 sm:text-base">
              Beberapa proyek yang telah kami bantu dari tahap masalah awal hingga memberi hasil
              nyata di lapangan.
            </p>
            <ArrowLink to="/portofolio">Semua {portfolio.length} studi kasus</ArrowLink>
          </div>
        </div>

        {/* Baris bergantian: Visual Kiri / Cerita Kanan -> Cerita Kiri / Visual Kanan */}
        <div className="divide-y divide-primary/12">
          {featured.map((item, idx) => {
            const reversed = idx % 2 === 1
            return (
              <article
                key={item.id}
                className="group grid gap-10 py-16 lg:grid-cols-12 lg:items-center lg:gap-14 lg:py-20"
              >
                <div className={`${reversed ? 'lg:order-2' : 'lg:order-1'} lg:col-span-7`}>
                  <Link
                    to={`/portofolio?project=${item.id}`}
                    className="block overflow-hidden border border-primary/15"
                  >
                    <div className="aspect-[16/10] w-full">
                      <PortfolioVisual item={item} />
                    </div>
                  </Link>
                  <div className="mt-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-primary/50">
                    <span>{item.client}</span>
                    <span>CASE 0{idx + 1} · {item.year}</span>
                  </div>
                </div>

                <div className={`${reversed ? 'lg:order-1' : 'lg:order-2'} lg:col-span-5`}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary/55">
                    0{idx + 1} · {item.categoryLabel}
                  </p>
                  <h3 className="mt-3 text-3xl font-medium tracking-[-0.03em] text-primary sm:text-4xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 inline-block border border-primary/20 px-2.5 py-1 font-mono text-[11px] text-primary">
                    {item.impact}
                  </p>
                  <p className="mt-5 text-sm leading-relaxed text-primary/75 sm:text-base">
                    {item.description}
                  </p>
                  <div className="mt-5 border-t border-primary/10 pt-4 text-xs leading-relaxed text-primary/65">
                    <span className="font-mono uppercase tracking-[0.14em] text-primary/50">
                      Solusi:{' '}
                    </span>
                    {item.solution}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <PixelTag key={tag}>{tag}</PixelTag>
                    ))}
                  </div>
                  <div className="mt-7 flex flex-wrap items-center gap-6">
                    <ArrowLink to={`/portofolio?project=${item.id}`}>
                      Buka studi kasus
                    </ArrowLink>
                    {item.liveUrl && (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="suki-link pb-1 font-mono text-xs uppercase tracking-[0.14em] text-primary/70 hover:text-primary"
                      >
                        Kunjungi Live ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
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
    <section data-nav-theme="light" className="border-t border-primary/12 bg-cream py-24 sm:py-32">
      <div className="editorial-wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionKicker index="BAB 06">Suara Klien</SectionKicker>
            <RevealHeading
              lines={['Cerita mereka yang', 'tumbuh bersama Xora']}
              className="text-3xl font-medium leading-[1.04] tracking-[-0.03em] text-primary sm:text-5xl"
            />
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="max-w-md text-sm leading-relaxed text-primary/70 sm:text-base lg:ml-auto">
              Dari pemilik usaha kopi, kepala sekolah, hingga perangkat desa — kolaborasi yang
              terbangun selalu berlanjut jangka panjang.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Kiri: 4 Testimoni 2x2 */}
          <div className="grid border-t border-primary/12 sm:grid-cols-2 lg:col-span-7">
            {testimonials.map((t, idx) => (
              <figure
                key={t.name}
                className="flex flex-col justify-between border-b border-primary/12 py-7 sm:odd:border-r sm:odd:pr-7 sm:even:pl-7"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary/45">
                    0{idx + 1} · {t.role}
                  </span>
                  <blockquote className="mt-3.5 text-base font-normal leading-relaxed text-primary">
                    “{t.quote}”
                  </blockquote>
                </div>
                <figcaption className="mt-5 flex items-center justify-between border-t border-primary/10 pt-3.5 text-xs">
                  <span className="font-medium text-primary">{t.name}</span>
                  <span className="font-mono text-primary/50" aria-label="Rating 5 dari 5">
                    ★★★★★
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Kanan: Foto Editorial Budaya Tim / Serah Terima Klien */}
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
    <section data-nav-theme="dark" className="bg-primary py-24 text-cream sm:py-32">
      <div className="editorial-wrap">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionKicker index="EPILOG" dark>Mulai Bab Baru</SectionKicker>
            <RevealHeading
              lines={['Punya ide? Mari kita', 'tulis bab berikutnya bersama.']}
              className="text-3xl font-medium leading-[1.04] tracking-[-0.03em] text-cream sm:text-5xl"
            />
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-cream/75 sm:text-base">
              Konsultasi gratis tanpa komitmen. Ceritakan kebutuhan Anda, kami bantu susun
              arsitektur, timeline, dan estimasi biayanya.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/kontak"
                className="group inline-flex items-center gap-3 border border-cream bg-cream px-7 py-3.5 text-sm font-medium text-primary transition-colors duration-300 hover:bg-cream/90"
              >
                <span>Mulai Proyek</span>
                <PixelArrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center border border-cream/35 px-6 py-3.5 text-sm font-medium text-cream transition-colors duration-300 hover:border-cream hover:bg-cream hover:text-primary"
              >
                WhatsApp Kami ↗
              </a>
            </div>
          </div>

          <div className="border border-cream/20 bg-primary-deep/35 p-6 sm:p-8 lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-pixel">
              Kontak Cepat
            </p>
            <dl className="mt-5 divide-y divide-cream/15 border-t border-cream/15 text-sm">
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-cream/60">Email</dt>
                <dd>
                  <a href={`mailto:${site.email}`} className="suki-link font-medium text-cream">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-cream/60">WhatsApp</dt>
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
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-cream/60">Respon</dt>
                <dd className="text-cream/85">Maksimal 1×24 jam kerja</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-cream/60">Estimasi</dt>
                <dd className="text-pixel">Gratis tanpa komitmen</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
