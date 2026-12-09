import { Link } from 'react-router-dom'
import PixelArrow from './PixelArrow'

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2.5 border font-sans font-medium tracking-[-0.01em] transition-colors duration-300'
  const variants = {
    primary: 'border-primary bg-primary text-cream hover:bg-primary-deep hover:border-primary-deep',
    outline: 'border-primary/25 bg-transparent text-primary hover:border-primary hover:bg-primary hover:text-cream',
    dark: 'border-cream bg-cream text-primary hover:bg-cream/90',
    cream: 'border-cream bg-cream text-primary hover:bg-cream/90',
    pixel: 'border-cream/35 bg-transparent text-cream hover:border-cream hover:bg-cream hover:text-primary',
  }
  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-sm',
  }
  const cls = `${base} ${variants[variant] || variants.primary} ${sizes[size]} ${className}`

  if (to) {
    return (
      <Link to={to} className={cls} {...props}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={cls} {...props}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={cls} {...props}>
      {children}
    </button>
  )
}

export function PixelTag({ children, className = '', dark = false }) {
  return (
    <span
      className={`inline-flex items-center gap-2 border px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] ${
        dark ? 'border-cream/25 text-cream/85' : 'border-primary/20 text-primary/80'
      } ${className}`}
    >
      <span className={`h-1.5 w-1.5 ${dark ? 'bg-pixel' : 'bg-primary/50'}`} />
      {children}
    </span>
  )
}

export function ArrowLink({ to, children, dark = false, className = '' }) {
  return (
    <Link
      to={to}
      className={`group suki-link inline-flex items-center gap-2.5 pb-1 font-mono text-xs uppercase tracking-[0.14em] ${
        dark ? 'text-cream' : 'text-primary'
      } ${className}`}
    >
      <span>{children}</span>
      <PixelArrow className="h-3 w-3 transition-transform duration-500 group-hover:translate-x-1" />
    </Link>
  )
}

export function SectionKicker({ children, index, dark = false, className = '' }) {
  return (
    <p
      className={`mb-4 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] ${
        dark ? 'text-cream/70' : 'text-primary/65'
      } ${className}`}
    >
      <span aria-hidden="true" className={`h-1.5 w-1.5 shrink-0 ${dark ? 'bg-pixel' : 'bg-primary'}`} />
      {index && <span className={dark ? 'text-cream/40' : 'text-primary/40'}>{index}</span>}
      <span>{children}</span>
    </p>
  )
}

export function Marquee({ items, dark = false, className = '' }) {
  return (
    <div className={`marquee-fade relative overflow-hidden whitespace-nowrap ${className}`}>
      <div className="animate-marquee inline-flex w-max items-center gap-10">
        {[0, 1].map((dup) => (
          <div key={dup} className="inline-flex items-center gap-10" aria-hidden={dup === 1}>
            {items.map((item, i) => (
              <span key={i} className="inline-flex items-center gap-10">
                <span
                  className={`inline-block font-mono text-xs uppercase tracking-[0.18em] ${
                    dark ? 'text-cream/75' : 'text-primary/60'
                  }`}
                >
                  {item}
                </span>
                <span className={`inline-block h-1 w-1 ${dark ? 'bg-pixel/70' : 'bg-primary/30'}`} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
