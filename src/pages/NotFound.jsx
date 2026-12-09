import { Link } from 'react-router-dom'
import PixelArrow from '../components/ui/PixelArrow'

export default function NotFoundPage() {
  return (
    <section data-nav-theme="dark" className="flex min-h-[70vh] items-center justify-center bg-primary px-6 py-28 text-cream">
      <title>404 — Halaman Tidak Ditemukan · Xora</title>
      <meta name="robots" content="noindex" />

      <div className="max-w-md text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-pixel">Error 404</p>
        <h1 className="mt-4 text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-cream/75 sm:text-base">
          Tautan yang Anda tuju tidak tersedia atau sudah dipindahkan. Mari kembali ke beranda.
        </p>
        <Link
          to="/"
          className="group mt-9 inline-flex items-center gap-3 border border-cream bg-cream px-7 py-3.5 text-sm font-medium text-primary transition-colors duration-300 hover:bg-cream/90"
        >
          <span>Kembali ke Beranda</span>
          <PixelArrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  )
}
