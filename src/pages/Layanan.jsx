import { Link } from 'react-router-dom'
import { PageHeader } from '../components/ui/SectionHeader'
import RevealHeading from '../components/motion/RevealHeading'
import { SectionKicker, ArrowLink } from '../components/ui/Button.jsx'
import PixelArrow from '../components/ui/PixelArrow'
import { services } from '../data/services'

export default function LayananPage() {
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
        description="Dari halaman web sederhana hingga sistem infrastruktur lengkap — seluruhnya dibangun dalam satu standar kualitas yang sama."
      />

      {Object.values(services).map((cat, idx) => {
        const dark = idx % 2 === 1
        return (
          <section
            key={cat.slug}
            data-nav-theme={dark ? 'dark' : 'light'}
            className={`py-16 sm:py-20 ${
              dark ? 'bg-primary text-cream' : 'border-t border-primary/12 bg-cream text-primary'
            }`}
          >
            <div className="editorial-wrap">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                  <SectionKicker index={`0${idx + 1}`} dark={dark}>
                    {cat.kicker}
                  </SectionKicker>
                  <RevealHeading
                    lines={[cat.title]}
                    className={`text-3xl font-medium tracking-[-0.03em] sm:text-4xl ${
                      dark ? 'text-cream' : 'text-primary'
                    }`}
                  />
                </div>
                <div className="flex flex-col items-start gap-3 lg:col-span-5 lg:items-end lg:text-right">
                  <p className={`max-w-md text-sm leading-relaxed ${dark ? 'text-cream/75' : 'text-primary/65'}`}>
                    {cat.description}
                  </p>
                  <ArrowLink to={`/layanan/${cat.slug}`} dark={dark}>
                    Halaman {cat.title}
                  </ArrowLink>
                </div>
              </div>

              {/* 3 kolom penuh memanfaatkan seluruh lebar tanpa gutter kiri kosong */}
              <div
                className={`mt-10 grid border-t sm:grid-cols-2 lg:grid-cols-3 ${
                  dark ? 'border-cream/15' : 'border-primary/12'
                }`}
              >
                {cat.services.map((s, sIdx) => (
                  <Link
                    key={s.slug}
                    to={`/layanan/${cat.slug}/${s.slug}`}
                    className={`group flex flex-col justify-between border-b py-6 transition-colors duration-300 sm:px-6 lg:border-r lg:[&:nth-child(3n)]:border-r-0 lg:[&:nth-child(3n+1)]:pl-0 lg:[&:nth-child(3n)]:pr-0 ${
                      dark
                        ? 'border-cream/15 hover:bg-cream/[0.04]'
                        : 'border-primary/12 hover:bg-primary/[0.025]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-mono text-[11px] uppercase tracking-[0.14em] ${
                            dark ? 'text-pixel/85' : 'text-primary/45'
                          }`}
                        >
                          {String(sIdx + 1).padStart(2, '0')} · {s.timeline}
                        </span>
                        <PixelArrow
                          className={`h-3.5 w-3.5 transition-all duration-300 group-hover:translate-x-1 ${
                            dark ? 'text-cream/55 group-hover:text-cream' : 'text-primary/45 group-hover:text-primary'
                          }`}
                        />
                      </div>
                      <h3 className="mt-4 text-xl font-medium tracking-[-0.02em]">
                        {s.title}
                      </h3>
                      <p
                        className={`mt-2 text-sm leading-relaxed ${
                          dark ? 'text-cream/70' : 'text-primary/65'
                        }`}
                      >
                        {s.short}
                      </p>
                    </div>
                    <div
                      className={`mt-5 flex items-center justify-between border-t pt-3.5 font-mono text-[11px] uppercase tracking-[0.12em] ${
                        dark ? 'border-cream/12 text-cream/75' : 'border-primary/10 text-primary/65'
                      }`}
                    >
                      <span>Mulai {s.startingPrice}</span>
                      <span className={dark ? 'group-hover:text-pixel' : 'group-hover:text-primary'}>
                        Detail →
                      </span>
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
