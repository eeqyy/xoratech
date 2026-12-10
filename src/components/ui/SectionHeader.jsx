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
            `type-title ${dark ? 'text-cream' : 'text-primary'}`
          }
        />
      )}
      {description && (
        <p
          className={`type-body mt-4 max-w-xl ${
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
      className={`bg-cream pb-10 pt-16 sm:pb-14 sm:pt-24 ${className}`.trim()}
    >
      <div className="editorial-wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionKicker index={index}>{kicker}</SectionKicker>
            <RevealHeading
              as="h1"
              lines={titleLines}
              className="type-display text-primary"
            />
          </div>
          {description && (
            <div className="lg:col-span-5">
              <p className="type-body text-primary/70 lg:ml-auto lg:max-w-md">
                {description}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
