import { Link } from 'react-router-dom'
import RevealHeading from '../components/motion/RevealHeading'
import CountUp from '../components/motion/CountUp'
import { SectionKicker, PixelTag } from '../components/ui/Button.jsx'
import EditorialPhoto from '../components/ui/EditorialPhoto'
import PixelArrow from '../components/ui/PixelArrow'
import { stats } from '../data/content'
import { storyChapters } from '../data/story'

export default function TentangPage() {
  const { origin, philosophy, culturePhoto } = storyChapters

  const missions = [
    'Memberikan solusi digital yang efektif, cepat, dan terukur sesuai kebutuhan nyata.',
    'Membangun aplikasi dan website yang kokoh, rapi, dan mudah dikelola tim internal.',
    'Mendukung pertumbuhan UMKM, lembaga pendidikan, dan layanan publik lewat teknologi.',
    'Menjaga komunikasi transparan serta kepercayaan di setiap proyek.',
  ]

  return (
    <div>
      <title>Tentang Kami — Xora</title>
      <meta
        name="description"
        content="Kenali Xora — partner pengembangan website, aplikasi, dan infrastruktur IT tepercaya untuk bisnis, UMKM, sekolah, desa, dan instansi pemerintah."
      />

      {/* Opening Dark Header */}
      <section data-nav-theme="dark" className="bg-primary py-16 text-cream sm:py-24">
        <div className="editorial-wrap">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionKicker index="TENTANG" dark>Kisah Xora</SectionKicker>
              <RevealHeading
                as="h1"
                lines={['Partner digital yang', 'tumbuh bersama klien']}
                className="text-4xl font-medium leading-[1.04] tracking-[-0.035em] text-cream sm:text-5xl lg:text-[4rem]"
              />
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-cream/80 lg:ml-auto lg:max-w-md">
                {origin.lead}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bab 01: Teks Kiri — Foto Studio Kanan */}
      <section data-nav-theme="light" className="bg-cream py-20 sm:py-28">
        <div className="editorial-wrap">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-6">
              <SectionKicker index="BAB 01">Latar Belakang</SectionKicker>
              <RevealHeading
                lines={origin.titleLines}
                className="text-3xl font-medium leading-[1.05] tracking-[-0.03em] text-primary sm:text-4xl"
              />
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-primary/75 sm:text-base">
                {origin.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                <PixelTag>Website</PixelTag>
                <PixelTag>Aplikasi</PixelTag>
                <PixelTag>IT Support</PixelTag>
              </div>
            </div>

            <div className="lg:col-span-6">
              <EditorialPhoto
                src={origin.photo.image}
                alt={origin.photo.alt}
                figure={origin.photo.figure}
                aspect="landscape"
                tone="cobalt"
                photoHint={origin.photo.photoHint}
                caption={origin.photo.caption}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bab 02: Foto Kiri — Visi & Misi Kanan */}
      <section data-nav-theme="light" className="border-t border-primary/12 bg-cream py-20 sm:py-28">
        <div className="editorial-wrap">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <EditorialPhoto
                src={philosophy.photo.image}
                alt={philosophy.photo.alt}
                figure={philosophy.photo.figure}
                aspect="portrait"
                tone="deep"
                photoHint={philosophy.photo.photoHint}
                caption={philosophy.photo.caption}
              />
            </div>

            <div className="order-1 lg:order-2 lg:col-span-7">
              <SectionKicker index="BAB 02">Arah &amp; Prinsip</SectionKicker>
              <div className="border-t border-primary/15 pt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary/50">Visi</p>
                <p className="mt-3 text-xl font-medium leading-snug tracking-[-0.02em] text-primary sm:text-2xl">
                  Menjadi partner digital paling tepercaya untuk bertumbuhnya bisnis dan institusi
                  di Indonesia melalui teknologi yang relevan.
                </p>
              </div>

              <div className="mt-10">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary/50">Misi</p>
                <ul className="mt-4 divide-y divide-primary/12 border-y border-primary/12">
                  {missions.map((m, idx) => (
                    <li key={m} className="flex items-baseline gap-5 py-4 text-sm leading-relaxed text-primary/80 sm:text-base">
                      <span className="font-mono text-xs text-primary/45">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Jejak Angka */}
      <section data-nav-theme="dark" className="bg-primary text-cream">
        <div className="editorial-wrap py-16 sm:py-20">
          <div className="grid grid-cols-2 gap-y-8 md:grid-cols-4 md:divide-x md:divide-cream/15">
            {stats.map((stat) => (
              <div key={stat.label} className="md:px-8 md:first:pl-0 md:last:pr-0">
                <div className="text-4xl font-medium tracking-[-0.04em] sm:text-5xl">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-pixel">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Budaya Tim & Ajakan Kolaborasi */}
      <section data-nav-theme="light" className="bg-cream py-20 sm:py-28">
        <div className="editorial-wrap">
          <EditorialPhoto
            src={culturePhoto.image}
            alt={culturePhoto.alt}
            figure={culturePhoto.figure}
            aspect="cinema"
            tone="soft"
            photoHint={culturePhoto.photoHint}
            caption={culturePhoto.caption}
            parallaxOffset={36}
          />

          <div className="mt-16 flex flex-col justify-between gap-6 border-t border-primary/15 pt-10 md:flex-row md:items-end">
            <div>
              <SectionKicker index="BAB 03">Kolaborasi</SectionKicker>
              <RevealHeading
                lines={['Tertarik bekerja bersama kami?']}
                className="text-3xl font-medium leading-[1.06] tracking-[-0.03em] text-primary sm:text-4xl"
              />
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-primary/70 sm:text-base">
                Ceritakan kebutuhan proyek Anda. Tim kami akan merespons dalam satu hari kerja.
              </p>
            </div>
            <Link
              to="/kontak"
              className="group inline-flex shrink-0 items-center gap-3 border border-primary bg-primary px-7 py-3.5 text-sm font-medium text-cream transition-colors duration-300 hover:bg-primary-deep hover:border-primary-deep"
            >
              <span>Mulai Konsultasi</span>
              <PixelArrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
