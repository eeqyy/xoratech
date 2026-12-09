import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Logo from '../ui/Logo'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import { lenisStart, lenisStop } from '../../lib/smooth'
import { EASE } from '../motion/constants'

const navLinks = [
  { to: '/', label: 'Beranda' },
  { to: '/layanan', label: 'Layanan' },
  { to: '/portofolio', label: 'Portofolio' },
  { to: '/tentang', label: 'Tentang' },
  { to: '/kontak', label: 'Kontak' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [overDark, setOverDark] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  const scrolledRef = useRef(scrolled)
  scrolledRef.current = scrolled
  useEffect(() => {
    const sync = (v) => {
      const next = v > 16
      if (next !== scrolledRef.current) setScrolled(next)
    }
    const onWindowScroll = () => sync(window.scrollY)
    window.addEventListener('scroll', onWindowScroll, { passive: true })

    let off
    const t = window.setTimeout(() => {
      const lenis = window.__lenis
      if (lenis?.on) {
        const handler = ({ scroll }) => sync(scroll)
        lenis.on('scroll', handler)
        off = () => lenis.off('scroll', handler)
      }
    }, 60)
    onWindowScroll()
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('scroll', onWindowScroll)
      off?.()
    }
  }, [])

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('[data-nav-theme]'))
    if (!sections.length) {
      setOverDark(false)
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        const active = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (active) {
          setOverDark(active.target.dataset.navTheme === 'dark')
        }
      },
      { rootMargin: '-80px 0px -55% 0px' }
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [location.pathname])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!open) return
    lenisStop()
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = prev
      lenisStart()
    }
  }, [open])

  const dark = overDark && !open
  const borderCls = dark
    ? scrolled ? 'border-cream/15' : 'border-transparent'
    : scrolled ? 'border-primary/12' : 'border-transparent'
  const navBg = dark
    ? scrolled ? 'bg-primary/95 backdrop-blur-md' : 'bg-primary'
    : scrolled ? 'bg-cream/95 backdrop-blur-md' : 'bg-cream'

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${navBg} ${borderCls}`}
    >
      <div className="editorial-wrap flex h-16 items-center justify-between lg:h-[4.5rem]">
        <div className="flex items-center lg:w-1/4">
          <Logo variant={dark ? 'dark' : 'light'} />
        </div>

        <nav aria-label="Navigasi utama" className="hidden items-center justify-center gap-9 lg:flex lg:flex-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `suki-link text-sm font-normal tracking-[-0.01em] transition-colors duration-300 ${
                  isActive
                    ? dark ? 'text-cream' : 'text-primary'
                    : dark ? 'text-cream/65 hover:text-cream' : 'text-primary/65 hover:text-primary'
                }`
              }
            >
              {({ isActive }) => (
                <span data-active={isActive ? 'true' : undefined}>{link.label}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden justify-end lg:flex lg:w-1/4">
          <Button to="/kontak" size="sm" variant={dark ? 'pixel' : 'outline'}>
            Konsultasi
          </Button>
        </div>

        <div className="flex items-center lg:hidden">
          <button
            type="button"
            className={`flex h-10 w-10 items-center justify-center border transition-colors duration-300 ${
              dark
                ? 'border-cream/25 text-cream hover:border-cream'
                : 'border-primary/20 text-primary hover:border-primary'
            }`}
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={open}
          >
            <Icon name={open ? 'close' : 'menu'} className="h-5 w-5" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Navigasi mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="overflow-hidden border-t border-primary/10 bg-cream lg:hidden"
          >
            <div className="editorial-wrap flex flex-col divide-y divide-primary/10 py-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `py-4 text-lg font-medium tracking-[-0.02em] transition-colors ${
                      isActive ? 'text-primary' : 'text-primary/65 hover:text-primary'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="pt-5 pb-3">
                <Button to="/kontak" className="w-full">
                  Konsultasi Gratis
                </Button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
