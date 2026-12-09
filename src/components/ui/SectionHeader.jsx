import RevealHeading from '../motion/RevealHeading'
import { SectionKicker } from './Button.jsx'

export default function SectionHeader({
  kicker,
  index,
  title,
  titleLines,
  description,
  dark = false,
  align = 'left',
  action,
  className = '',
  headingClassName = '',
  headingAs = 'h2',
}) {
  const lines = titleLines ?? (title ? [title] : [])
  const isCenter = align === 'center'
  return (
    <div className={`${isCenter ? 'text-center' : ''} ${className}`.trim()}>
      {kicker && (
        <SectionKicker index={index} dark={dark} className={isCenter ? 'justify-center' : ''}>
          {kicker}
        </SectionKicker>
      )}
      {lines.length > 0 && (
        <RevealHeading
          as={headingAs}
          lines={lines}
          className={
            headingClassName ||
            `text-3xl font-medium leading-[1.06] tracking-[-0.03em] sm:text-5xl ${
              dark ? 'text-cream' : 'text-primary'
            }`
          }
        />
      )}
      {description && (
        <p
          className={`mt-4 max-w-xl text-base leading-relaxed ${
            isCenter ? 'mx-auto' : ''
          } ${dark ? 'text-cream/75' : 'text-primary/65'}`}
        >
          {description}
        </p>
      )}
      {action && <div className={`mt-6 ${isCenter ? 'flex justify-center' : ''}`}>{action}</div>}
    </div>
  )
}

export function PageHeader({ kicker, index, titleLines, description, className = '' }) {
  return (
    <section
      data-nav-theme="light"
      className={`border-b border-primary/12 bg-cream py-14 sm:py-20 ${className}`.trim()}
    >
      <div className="editorial-wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionKicker index={index}>{kicker}</SectionKicker>
            <RevealHeading
              as="h1"
              lines={titleLines}
              className="text-4xl font-medium leading-[1.04] tracking-[-0.035em] text-primary sm:text-5xl lg:text-[3.75rem]"
            />
          </div>
          {description && (
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-primary/70 lg:max-w-md lg:ml-auto">
                {description}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
