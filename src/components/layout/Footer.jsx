import { Link } from 'react-router-dom'
import Logo from '../ui/Logo'
import Icon from '../ui/Icon'
import { allServices } from '../../data/services'
import { site } from '../../data/site'

const companyLinks = [
  { to: '/layanan', label: 'Semua Layanan' },
  { to: '/tentang', label: 'Tentang Kami' },
  { to: '/portofolio', label: 'Portofolio' },
  { to: '/kontak', label: 'Kontak' },
]

export default function Footer() {
  return (
    <footer className="border-t border-cream/15 bg-primary text-cream">
      <div className="editorial-wrap py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo variant="dark" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/75">
              Partner digital untuk bisnis, sekolah, desa, hingga instansi pemerintah — membangun
              website, aplikasi, dan infrastruktur IT yang rapi, cepat, dan tahan lama.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {site.socials.map(({ icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex h-9 w-9 items-center justify-center border border-cream/20 text-cream/80 transition-colors duration-300 hover:border-pixel hover:text-pixel"
                >
                  <Icon name={icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-cream/55">
              Layanan
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {allServices.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/layanan/${cat.slug}`}
                    className="suki-link text-cream/85 transition-colors hover:text-cream"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-cream/55">
              Perusahaan
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {companyLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="suki-link text-cream/85 transition-colors hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-cream/55">
              Kontak
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/85">
              <li>
                <a href={`mailto:${site.email}`} className="suki-link hover:text-cream">
                  {site.email}
                </a>
              </li>
              <li>
                <a href={`tel:+${site.whatsappNumber}`} className="suki-link hover:text-cream">
                  {site.whatsappDisplay}
                </a>
              </li>
              <li className="text-cream/65">{site.address}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-cream/15 pt-6 text-xs text-cream/60 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-cream/75">
              <span className="h-1.5 w-1.5 bg-pixel" />
              {site.tagline}
            </span>
            <a
              href="https://streamlinehq.com/icons/pixel"
              target="_blank"
              rel="noopener noreferrer"
              className="suki-link text-cream/50 hover:text-cream/80"
            >
              Icons: Streamline Pixel (CC BY 4.0)
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
