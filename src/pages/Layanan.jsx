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
            className={`py-20 sm:py-24 ${dark ? 'bg-primary text-cream' : 'bg-cream text-primary'}`}
          >
            <div className="editorial-wrap">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                  <SectionKicker index={`0${idx + 1}`} dark={dark}>
                    {cat.kicker}
                  </SectionKicker>
                  <RevealHeading
                    lines={[cat.title]}
                    className={`type-title ${dark ? 'text-cream' : 'text-primary'}`}
                  />
                </div>
                <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end lg:text-right">
                  <p className={`type-body max-w-md ${dark ? 'text-cream/75' : 'text-primary/65'}`}>
                    {cat.description}
                  </p>
                  <ArrowLink to={`/layanan/${cat.slug}`} dark={dark}>
                    Halaman {cat.title}
                  </ArrowLink>
                </div>
              </div>

              {/* Grid 3 kolom bersih dipisahkan oleh spasi lega tanpa garis kotak */}
              <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {cat.services.map((s, sIdx) => (
                  <Link
                    key={s.slug}
                    to={`/layanan/${cat.slug}/${s.slug}`}
                    className={`group flex flex-col justify-between p-5 -mx-5 transition-colors duration-300 ${
                      dark ? 'hover:bg-cream/[0.05]' : 'hover:bg-primary/[0.03]'
                    }`}
                  >
                    <div>
                      <div className="type-label flex items-center justify-between">
                        <span className={dark ? 'text-pixel/85' : 'text-primary/45'}>
                          {String(sIdx + 1).padStart(2, '0')} · {s.timeline}
                        </span>
                        <PixelArrow
                          className={`h-3.5 w-3.5 transition-all duration-300 group-hover:translate-x-1 ${
                            dark ? 'text-cream/55 group-hover:text-cream' : 'text-primary/45 group-hover:text-primary'
                          }`}
                        />
                      </div>
                      <h3 className="type-sub mt-4 transition-transform duration-300 group-hover:translate-x-1">
                        {s.title}
                      </h3>
                      <p className={`type-body mt-2.5 ${dark ? 'text-cream/70' : 'text-primary/65'}`}>
                        {s.short}
                      </p>
                    </div>
                    <div
                      className={`type-label mt-6 flex items-center justify-between ${
                        dark ? 'text-cream/70' : 'text-primary/60'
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
