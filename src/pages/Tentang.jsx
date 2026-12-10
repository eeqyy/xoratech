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
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionKicker index="TENTANG" dark>Kisah Xora</SectionKicker>
              <RevealHeading
                as="h1"
                lines={['Partner digital yang', 'tumbuh bersama klien']}
                className="type-display text-cream"
              />
            </div>
            <div className="lg:col-span-5">
              <p className="type-body text-cream/80 lg:ml-auto lg:max-w-md">
                {origin.lead}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bab 01: Teks Kiri — Foto Studio Kanan */}
      <section data-nav-theme="light" className="bg-cream py-24 sm:py-28">
        <div className="editorial-wrap">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-20">
            <div className="lg:col-span-6">
              <SectionKicker index="BAB 01">Latar Belakang</SectionKicker>
              <RevealHeading lines={origin.titleLines} className="type-title text-primary" />
              <div className="type-body mt-7 space-y-5 text-primary/75">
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
      <section data-nav-theme="light" className="bg-cream pb-24 pt-8 sm:pb-28 sm:pt-12">
        <div className="editorial-wrap">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-20">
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
              <div>
                <p className="type-label text-primary/50">Visi</p>
                <p className="type-sub mt-3 text-primary">
                  Menjadi partner digital paling tepercaya untuk bertumbuhnya bisnis dan institusi
                  di Indonesia melalui teknologi yang relevan.
                </p>
              </div>

              <div className="mt-12">
                <p className="type-label text-primary/50">Misi</p>
                <ul className="type-body mt-5 space-y-4">
                  {missions.map((m, idx) => (
                    <li key={m} className="flex items-baseline gap-5 text-primary/80">
                      <span className="type-label text-primary/45">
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
        <div className="editorial-wrap py-20 sm:py-24">
          <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="type-display text-cream">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="type-label mt-3 text-pixel">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Budaya Tim & Ajakan Kolaborasi */}
      <section data-nav-theme="light" className="bg-cream py-24 sm:py-28">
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

          <div className="mt-20 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <SectionKicker index="BAB 03">Kolaborasi</SectionKicker>
              <RevealHeading
                lines={['Tertarik bekerja bersama kami?']}
                className="type-title text-primary"
              />
              <p className="type-body mt-4 max-w-xl text-primary/70">
                Ceritakan kebutuhan proyek Anda. Tim kami akan merespons dalam satu hari kerja.
              </p>
            </div>
            <Link
              to="/kontak"
              style={{ '--btn-fill': '#020F2C' }}
              className="suki-btn type-body group inline-flex shrink-0 items-center gap-3 border border-primary bg-primary px-7 py-3.5 font-medium text-cream transition-colors duration-300 hover:border-primary-deep"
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
