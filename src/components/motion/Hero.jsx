import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import MaskedTextPressure from '../ui/MaskedTextPressure'
import PixelArrow from '../ui/PixelArrow'
import Magnetic from '../ui/Magnetic'
import HeroGrid from './HeroGrid'
import ScrambledText from '../reactbits/ScrambledText'
import { stats } from '../../data/content'
import { EASE } from './constants'

export default function Hero({ sectionRef }) {
  const reduce = useReducedMotion()

  return (
    <section
      id="prolog"
      ref={sectionRef}
      data-nav-theme="dark"
      className="relative flex min-h-[84svh] flex-col justify-between overflow-hidden bg-primary text-cream"
    >
      <HeroGrid className="opacity-45" />

      {/* Top metadata bar — tanpa garis bawah, dipisahkan oleh ruang */}
      <div className="editorial-wrap relative z-10 pt-10 sm:pt-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="type-label inline-flex items-center gap-2.5 text-cream/80">
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-pixel" />
            <ScrambledText
              as="span"
              effect="scramble"
              radius={75}
              duration={0.85}
              speed={0.55}
              scrambleChars=".:"
              scrambleColor="#3DF0C4"
              intro
              clickBurst={false}
            >
              Xora Tech · Digital Engineering Studio
            </ScrambledText>
          </div>
          <ScrambledText
            as="p"
            effect="scramble"
            radius={75}
            duration={0.85}
            speed={0.55}
            scrambleChars=".:"
            scrambleColor="#3DF0C4"
            intro
            clickBurst={false}
            className="type-label text-cream/65"
          >
            Website · Mobile &amp; Web App · IT Support
          </ScrambledText>
        </div>
      </div>

      {/* Main focal centerpiece */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: EASE }}
        className="editorial-wrap relative z-10 my-auto py-12 sm:py-16"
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

        <div className="mt-10 grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="type-sub max-w-2xl font-normal text-cream/85">
              Kami merancang dan membangun website, aplikasi mobile/web, serta infrastruktur IT
              yang cepat, rapi, dan siap bertumbuh bersama bisnis maupun institusi Anda.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end">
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
              <Link
                to="/layanan"
                style={{ '--btn-fill': '#FFFCFB' }}
                className="suki-btn type-body inline-flex items-center border border-cream/35 px-6 py-3.5 font-medium text-cream transition-colors duration-300 hover:border-cream hover:text-primary"
              >
                Lihat Layanan
              </Link>
            </Magnetic>
          </div>
        </div>
      </motion.div>

      {/* Bottom integrated metrics strip — dipisahkan ruang bersih tanpa garis */}
      <div className="editorial-wrap relative z-10 pb-10 sm:pb-12">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {stats.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 + idx * 0.08, ease: EASE }}
              className="group flex items-baseline gap-3"
            >
              <span className="type-title text-cream transition-transform duration-300 group-hover:-translate-y-0.5">
                {item.value}
                <span className="text-pixel">{item.suffix}</span>
              </span>
              <span className="type-label text-cream/65 transition-colors duration-300 group-hover:text-cream">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
