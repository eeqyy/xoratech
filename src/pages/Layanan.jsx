import { Link } from 'react-router-dom'
import { PageHeader } from '../components/ui/SectionHeader'
import RevealHeading from '../components/motion/RevealHeading'
import { SectionKicker, ArrowLink } from '../components/ui/Button.jsx'
import EditorialPhoto from '../components/ui/EditorialPhoto'
import PixelArrow from '../components/ui/PixelArrow'
import { scrollToTarget } from '../lib/smooth'
import { services } from '../data/services'

const CATEGORY_THEMES = {
  website: {
    navTheme: 'light',
    sectionBg: 'bg-cream text-primary',
    dark: false,
    photoLeft: false,
    photoTone: 'cobalt',
    descText: 'text-primary/70',
    card: 'bg-[#F2F5FB] text-primary hover:bg-primary hover:text-cream',
    cardTag: 'bg-primary/[0.08] text-primary group-hover:bg-cream/15 group-hover:text-pixel',
    cardDesc: 'text-primary/70 group-hover:text-cream/80',
    cardMeta: 'text-primary/55 group-hover:text-cream/80',
    arrow: 'text-primary/45 group-hover:text-pixel',
  },
  application: {
    navTheme: 'dark',
    sectionBg: 'bg-primary text-cream',
    dark: true,
    photoLeft: true,
    photoTone: 'deep',
    descText: 'text-cream/80',
    card: 'bg-primary-deep/45 text-cream hover:bg-cream hover:text-primary',
    cardTag: 'bg-cream/12 text-pixel group-hover:bg-primary/[0.08] group-hover:text-primary',
    cardDesc: 'text-cream/75 group-hover:text-primary/70',
    cardMeta: 'text-cream/60 group-hover:text-primary/60',
    arrow: 'text-cream/55 group-hover:text-primary',
  },
  software: {
    navTheme: 'dark',
    sectionBg: 'bg-primary-deep text-cream',
    dark: true,
    photoLeft: false,
    photoTone: 'cobalt',
    descText: 'text-cream/75',
    card: 'bg-cream/[0.07] text-cream hover:bg-cream hover:text-primary',
    cardTag: 'bg-pixel/15 text-pixel group-hover:bg-primary/[0.08] group-hover:text-primary',
    cardDesc: 'text-cream/70 group-hover:text-primary/70',
    cardMeta: 'text-cream/55 group-hover:text-primary/60',
    arrow: 'text-cream/55 group-hover:text-primary',
  },
}

export default function LayananPage() {
  const categoryList = Object.values(services)

  return (
    <div>
      <title>Layanan Digital &amp; IT — Xora</title>
      <meta
        name="description"
        content="Daftar lengkap layanan Xora: Website Development, Application Development (Android/iOS/Web App/ERP/POS), serta Software & IT Support."
      />

      <PageHeader
        index="01"
        kicker="Layanan"
        titleLines={['Solusi digital untuk', 'setiap kebutuhan']}
        description="Pilih kategori di bawah untuk langsung menuju layanan website, aplikasi, atau infrastruktur IT yang Anda butuhkan."
      />

      {/* Navigasi lompat kategori cepat agar 3 kategori langsung terpetakan jelas */}
      <section data-nav-theme="light" className="bg-cream pb-16 pt-2">
        <div className="editorial-wrap">
          <div className="grid gap-4 md:grid-cols-3">
            {categoryList.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => scrollToTarget(`#kategori-${cat.slug}`)}
                className="group flex flex-col items-start justify-between bg-[#F2F5FB] p-6 text-left text-primary transition-colors duration-300 hover:bg-primary hover:text-cream"
              >
                <div className="type-label flex w-full items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-primary/60 group-hover:text-pixel">
                    <span className="h-1.5 w-1.5 bg-primary group-hover:bg-pixel" />
                    {cat.index} · {cat.kicker}
                  </span>
                  <span className="text-primary/50 group-hover:text-cream/80">
                    {cat.services.length} layanan
                  </span>
                </div>
                <div className="mt-4 flex w-full items-center justify-between gap-3">
                  <span className="type-sub">{cat.title}</span>
                  <PixelArrow
                    direction="d"
                    className="h-3.5 w-3.5 text-primary/45 transition-transform duration-300 group-hover:translate-y-1 group-hover:text-pixel"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3 Bab Kategori dengan Latar Warna Berbeda (Cream -> Cobalt -> Navy), Foto Khusus & Kartu Tegas */}
      {categoryList.map((cat) => {
        const theme = CATEGORY_THEMES[cat.slug] || CATEGORY_THEMES.website
        return (
          <section
            id={`kategori-${cat.slug}`}
            key={cat.slug}
            data-nav-theme={theme.navTheme}
            className={`py-24 sm:py-28 ${theme.sectionBg}`}
          >
            <div className="editorial-wrap">
              {/* Banner Kategori: Foto + Intro Bergantian Kiri/Kanan */}
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
                <div className={`${theme.photoLeft ? 'lg:order-2' : 'lg:order-1'} lg:col-span-6`}>
                  <SectionKicker index={`KATEGORI ${cat.index}`} dark={theme.dark}>
                    {cat.kicker}
                  </SectionKicker>
                  <RevealHeading
                    lines={[cat.title]}
                    className={`type-title ${theme.dark ? 'text-cream' : 'text-primary'}`}
                  />
                  <p className={`type-body mt-5 max-w-xl ${theme.descText}`}>
                    {cat.description}
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-6">
                    <ArrowLink to={`/layanan/${cat.slug}`} dark={theme.dark}>
                      Buka halaman {cat.title}
                    </ArrowLink>
                    <span className={`type-label ${theme.dark ? 'text-cream/55' : 'text-primary/50'}`}>
                      {cat.services.length} jenis layanan
                    </span>
                  </div>
                </div>

                <div className={`${theme.photoLeft ? 'lg:order-1' : 'lg:order-2'} lg:col-span-6`}>
                  <EditorialPhoto
                    src={cat.image}
                    alt={cat.imageAlt}
                    figure={cat.figure}
                    aspect="landscape"
                    tone={theme.photoTone}
                    caption={cat.imageCaption}
                    dark={theme.dark}
                    parallaxOffset={24}
                  />
                </div>
              </div>

              {/* Grid Kartu Layanan: Tiap Jenis Layanan Punya Blok Tonal & Tag Tipe Jelas */}
              <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {cat.services.map((s, sIdx) => (
                  <Link
                    key={s.slug}
                    to={`/layanan/${cat.slug}/${s.slug}`}
                    className={`group flex flex-col justify-between p-6 transition-colors duration-300 ${theme.card}`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className={`type-label px-2.5 py-1 transition-colors duration-300 ${theme.cardTag}`}>
                          {String(sIdx + 1).padStart(2, '0')} · {s.tag}
                        </span>
                        <PixelArrow
                          className={`h-3.5 w-3.5 transition-all duration-300 group-hover:translate-x-1 ${theme.arrow}`}
                        />
                      </div>
                      <h3 className="type-sub mt-5">{s.title}</h3>
                      <p className={`type-body mt-2.5 transition-colors duration-300 ${theme.cardDesc}`}>
                        {s.short}
                      </p>
                    </div>
                    <div
                      className={`type-label mt-7 flex items-center justify-between transition-colors duration-300 ${theme.cardMeta}`}
                    >
                      <span>Mulai {s.startingPrice}</span>
                      <span>{s.timeline}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )
      })}
    </div>
  )
}
