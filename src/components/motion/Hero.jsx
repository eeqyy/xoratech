import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import MaskedTextPressure from '../ui/MaskedTextPressure'
import PixelArrow from '../ui/PixelArrow'
import HeroGrid from './HeroGrid'
import { stats } from '../../data/content'
import { EASE } from './constants'

export default function Hero({ sectionRef }) {
  const reduce = useReducedMotion()

  return (
    <section
      ref={sectionRef}
      data-nav-theme="dark"
      className="relative flex min-h-[82svh] flex-col justify-between overflow-hidden bg-primary text-cream"
    >
      <HeroGrid className="opacity-50" />

      {/* Top metadata bar */}
      <div className="editorial-wrap relative z-10 pt-8 sm:pt-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-cream/15 pb-5">
          <p className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-cream/80">
            <span aria-hidden="true" className="h-1.5 w-1.5 bg-pixel" />
            Xora Tech · Digital Engineering Studio
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cream/60">
            Website · Mobile &amp; Web App · IT Support
          </p>
        </div>
      </div>

      {/* Main focal centerpiece: Wordmark + concise editorial pitch + CTAs */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="editorial-wrap relative z-10 my-auto py-10 sm:py-14"
      >
        <MaskedTextPressure
          text="XORA"
          tag="h1"
          mediaType={reduce ? 'image' : 'video'}
          src={reduce ? '/videos/header-poster.jpg' : '/videos/header.mp4'}
          poster="/videos/header-poster.jpg"
          className="mx-auto w-full"
          textScale={0.25}
          minFontSize={80}
          fillScale={1.22}
          parallax={14}
          drift={8}
          brightness={1}
          reveal="rise"
          duration={1.0}
          trigger="view"
        />

        <div className="mt-8 grid items-end gap-8 border-t border-cream/15 pt-7 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="max-w-2xl text-lg leading-relaxed text-cream/85 sm:text-xl">
              Kami merancang dan membangun website, aplikasi mobile/web, serta infrastruktur IT
              yang cepat, rapi, dan siap bertumbuh bersama bisnis maupun institusi Anda.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 lg:col-span-5 lg:justify-end">
            <Link
              to="/kontak"
              className="group inline-flex items-center gap-3 border border-cream bg-cream px-7 py-3.5 text-sm font-medium text-primary transition-colors duration-300 hover:bg-cream/90"
            >
              <span>Mulai Proyek</span>
              <PixelArrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/layanan"
              className="inline-flex items-center border border-cream/35 px-6 py-3.5 text-sm font-medium text-cream transition-colors duration-300 hover:border-cream hover:bg-cream hover:text-primary"
            >
              Lihat Layanan
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Bottom integrated metrics strip — fills bottom rail with real proof */}
      <div className="editorial-wrap relative z-10 pb-8 sm:pb-10">
        <div className="grid grid-cols-2 gap-6 border-t border-cream/15 pt-6 sm:grid-cols-4">
          {stats.map((item) => (
            <div key={item.label} className="flex items-baseline gap-2.5">
              <span className="text-2xl font-medium tracking-[-0.03em] text-cream sm:text-3xl">
                {item.value}
                <span className="text-pixel">{item.suffix}</span>
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-cream/65">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
