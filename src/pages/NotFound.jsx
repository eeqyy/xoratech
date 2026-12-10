import { Link } from 'react-router-dom'
import PixelArrow from '../components/ui/PixelArrow'
import ScrambledText from '../components/reactbits/ScrambledText'

export default function NotFoundPage() {
  return (
    <section data-nav-theme="dark" className="flex min-h-[70vh] items-center justify-center bg-primary px-6 py-28 text-cream">
      <title>404 — Halaman Tidak Ditemukan · Xora</title>
      <meta name="robots" content="noindex" />

      <div className="max-w-lg text-center">
        <ScrambledText
          as="p"
          effect="scramble"
          radius={90}
          duration={1.0}
          speed={0.55}
          scrambleChars=".:/01"
          scrambleColor="#FFFCFB"
          intro
          clickBurst
          className="type-label text-pixel"
        >
          Error 404 · Signal Not Found
        </ScrambledText>

        <ScrambledText
          as="h1"
          effect="scramble"
          radius={120}
          duration={1.1}
          speed={0.5}
          scrambleChars=".:"
          scrambleColor="#3DF0C4"
          intro
          clickBurst
          className="type-title mt-4 text-cream"
        >
          Halaman tidak ditemukan
        </ScrambledText>

        <p className="type-body mx-auto mt-5 max-w-md text-cream/75">
          Tautan yang Anda tuju tidak tersedia atau sudah dipindahkan. Mari kembali ke beranda.
        </p>
        <Link
          to="/"
          style={{ '--btn-fill': '#020F2C' }}
          className="suki-btn type-body group mt-9 inline-flex items-center gap-3 border border-cream bg-cream px-7 py-3.5 font-medium text-primary transition-colors duration-300 hover:border-primary-deep hover:text-cream"
        >
          <span>Kembali ke Beranda</span>
          <PixelArrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  )
}
