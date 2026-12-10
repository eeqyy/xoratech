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
    'suki-btn inline-flex items-center justify-center gap-2.5 border font-sans font-medium tracking-[-0.01em] transition-colors duration-300'
  const variants = {
    primary: 'border-primary bg-primary text-cream hover:border-primary-deep',
    outline: 'border-primary/25 bg-transparent text-primary hover:border-primary hover:text-cream',
    dark: 'border-cream bg-cream text-primary hover:text-cream hover:border-primary-deep',
    cream: 'border-cream bg-cream text-primary hover:text-cream hover:border-primary-deep',
    pixel: 'border-cream/35 bg-transparent text-cream hover:border-cream hover:text-primary',
  }
  const fillColor = {
    primary: '#020F2C',
    outline: '#093FB4',
    dark: '#020F2C',
    cream: '#020F2C',
    pixel: '#FFFCFB',
  }
  const sizes = {
    sm: 'px-4 py-2 text-xs font-mono uppercase tracking-[0.14em]',
    md: 'px-6 py-3 type-body',
    lg: 'px-7 py-3.5 type-body',
  }
  const cls = `${base} ${variants[variant] || variants.primary} ${sizes[size]} ${className}`
  const style = { '--btn-fill': fillColor[variant] || '#020F2C', ...props.style }

  if (to) {
    return (
      <Link to={to} className={cls} {...props} style={style}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={cls} {...props} style={style}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={cls} {...props} style={style}>
      {children}
    </button>
  )
}

export function PixelTag({ children, className = '', dark = false }) {
  return (
    <span
      className={`type-label inline-flex items-center gap-2 px-2.5 py-1 transition-colors duration-300 ${
        dark
          ? 'bg-cream/10 text-cream/85 hover:bg-cream/15 hover:text-cream'
          : 'bg-primary/[0.06] text-primary/80 hover:bg-primary/10 hover:text-primary'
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
      className={`type-label group suki-link inline-flex items-center gap-2.5 pb-1 ${
        dark ? 'text-cream' : 'text-primary'
      } ${className}`}
    >
      <span>{children}</span>
      <PixelArrow className="h-3 w-3 transition-transform duration-500 group-hover:translate-x-1.5" />
    </Link>
  )
}

export function SectionKicker({ children, index, dark = false, className = '' }) {
  return (
    <p
      className={`type-label mb-4 flex items-center gap-2.5 ${
        dark ? 'text-cream/70' : 'text-primary/60'
      } ${className}`}
    >
      <span aria-hidden="true" className={`h-1.5 w-1.5 shrink-0 ${dark ? 'bg-pixel' : 'bg-primary'}`} />
      {index && <span className={dark ? 'text-cream/45' : 'text-primary/45'}>{index}</span>}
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
                  className={`type-label inline-block transition-colors duration-300 ${
                    dark ? 'text-cream/75 hover:text-pixel' : 'text-primary/55 hover:text-primary'
                  }`}
                >
                  {item}
                </span>
                <span className={`inline-block h-1 w-1 ${dark ? 'bg-pixel/70' : 'bg-primary/25'}`} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
