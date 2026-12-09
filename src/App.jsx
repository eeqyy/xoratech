import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import SmoothScroll from './components/layout/SmoothScroll'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ScrollToTop from './components/layout/ScrollToTop'
import RouteTransition from './components/ui/RouteTransition'
import ScrollProgress from './components/ui/ScrollProgress'
import BackToTop from './components/ui/BackToTop'
import { EASE } from './components/motion/constants'

const HomePage = lazy(() => import('./pages/Home'))
const LayananPage = lazy(() => import('./pages/Layanan'))
const LayananDetailPage = lazy(() => import('./pages/LayananDetail'))
const PortofolioPage = lazy(() => import('./pages/Portofolio'))
const TentangPage = lazy(() => import('./pages/Tentang'))
const KontakPage = lazy(() => import('./pages/Kontak'))
const AdminPage = lazy(() => import('./pages/Admin'))
const NotFoundPage = lazy(() => import('./pages/NotFound'))

function PageFallback() {
  return (
    <div className="grid min-h-[60vh] place-items-center bg-cream text-primary">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary/50">Memuat...</p>
    </div>
  )
}

export default function App() {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ ease: EASE, duration: 0.85 }}
    >
      <div className="min-h-screen bg-cream text-primary">
        <SmoothScroll />
        <ScrollToTop />
        <ScrollProgress />
        <Navbar />
        <RouteTransition>
          <main>
            <Suspense fallback={<PageFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/layanan" element={<LayananPage />} />
                <Route path="/layanan/:categorySlug" element={<LayananDetailPage />} />
                <Route path="/layanan/:categorySlug/:serviceSlug" element={<LayananDetailPage />} />
                <Route path="/portofolio" element={<PortofolioPage />} />
                <Route path="/tentang" element={<TentangPage />} />
                <Route path="/kontak" element={<KontakPage />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </main>
        </RouteTransition>
        <BackToTop />
        <Footer />
      </div>
    </MotionConfig>
  )
}
