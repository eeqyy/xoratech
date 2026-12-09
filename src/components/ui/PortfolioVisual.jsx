// Preview antarmuka produk bergaya editorial-minimal yang mengisi penuh frame kartu portofolio
export default function PortfolioVisual({ item }) {
  const accent = item.accent || '#3DF0C4'
  const motif = item.motif || 'browser'
  const slug = item.title.toLowerCase().replace(/[^a-z0-9]+/g, '')
  const host = item.liveUrl ? item.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '') : `${slug}.id`

  return (
    <div
      className="relative h-full w-full overflow-hidden select-none"
      style={{ backgroundColor: item.color || '#093FB4' }}
    >
      {/* Subtle coordinate dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage: 'radial-gradient(#FFFCFB 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      />
      {/* Soft accent ambient corner glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 88% 12%, ${accent}38 0%, transparent 52%)`,
        }}
      />

      {/* Rich full-frame UI mockup */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-end justify-center px-5 pt-6 sm:px-6 sm:pt-7"
      >
        {motif === 'mobile' ? (
          <div className="flex h-full w-full items-end justify-center gap-4">
            {/* Primary phone screen */}
            <div className="flex h-full w-40 flex-col border-x border-t border-cream/30 bg-primary-deep/90 p-3 transition-transform duration-500 group-hover:-translate-y-1">
              <div className="mx-auto mb-2.5 h-1 w-10 bg-cream/30" />
              <div className="flex items-center justify-between">
                <span className="font-mono text-[8px] uppercase tracking-wider text-cream/70">
                  {item.title}
                </span>
                <span className="h-2 w-2" style={{ backgroundColor: accent }} />
              </div>
              <div className="mt-2.5 border border-cream/15 p-2" style={{ backgroundColor: `${accent}18` }}>
                <div className="h-1.5 w-12" style={{ backgroundColor: accent }} />
                <div className="mt-2 flex items-end gap-1.5">
                  {[42, 68, 55, 88, 72, 95].map((h, i) => (
                    <span
                      key={i}
                      className="flex-1"
                      style={{
                        height: `${Math.round(h * 0.28)}px`,
                        backgroundColor: i === 5 ? accent : 'rgba(255,252,251,0.35)',
                      }}
                    />
                  ))}
                </div>
              </div>
              <div className="mt-2.5 grid flex-1 grid-cols-2 gap-2">
                <div className="border border-cream/15 bg-cream/5 p-1.5">
                  <div className="h-1.5 w-6 bg-cream/40" />
                  <div className="mt-2 h-2.5 w-10 bg-cream/80" />
                </div>
                <div className="border border-cream/15 bg-cream/5 p-1.5">
                  <div className="h-1.5 w-6 bg-cream/40" />
                  <div className="mt-2 h-2.5 w-8" style={{ backgroundColor: accent }} />
                </div>
              </div>
            </div>
            {/* Secondary companion card */}
            <div className="hidden h-[78%] w-36 flex-col justify-between border-x border-t border-cream/20 bg-primary-deep/70 p-3 sm:flex">
              <div className="space-y-2">
                <span className="inline-block px-1.5 py-0.5 font-mono text-[7px] uppercase text-primary-deep" style={{ backgroundColor: accent }}>
                  SYNC LIVE
                </span>
                <div className="h-2 w-4/5 bg-cream/65" />
                <div className="h-1.5 w-3/5 bg-cream/30" />
              </div>
              <div className="space-y-1.5 border-t border-cream/15 pt-2.5">
                <div className="h-1.5 w-full bg-cream/25" />
                <div className="h-1.5 w-3/4 bg-cream/20" />
              </div>
            </div>
          </div>
        ) : motif === 'dashboard' ? (
          <div className="flex h-full w-full flex-col border-x border-t border-cream/30 bg-primary-deep/90 p-3.5 transition-transform duration-500 group-hover:-translate-y-1">
            <div className="mb-3 flex items-center justify-between border-b border-cream/15 pb-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2" style={{ backgroundColor: accent }} />
                <span className="font-mono text-[9px] tracking-wider text-cream/75">
                  {host}
                </span>
              </div>
              <span className="border border-cream/20 px-1.5 py-0.5 font-mono text-[8px] text-cream/70">
                REAL-TIME
              </span>
            </div>
            <div className="grid flex-1 grid-cols-12 gap-3">
              <div className="col-span-3 space-y-2 border-r border-cream/15 pr-2">
                <div className="h-2.5 w-full" style={{ backgroundColor: `${accent}90` }} />
                <div className="h-1.5 w-4/5 bg-cream/30" />
                <div className="h-1.5 w-3/4 bg-cream/20" />
                <div className="h-1.5 w-4/5 bg-cream/20" />
                <div className="h-1.5 w-2/3 bg-cream/15" />
              </div>
              <div className="col-span-9 flex flex-col gap-2.5">
                <div className="grid grid-cols-3 gap-2">
                  {[0, 1, 2].map((k) => (
                    <div
                      key={k}
                      className="border border-cream/15 p-2"
                      style={{ backgroundColor: k === 2 ? `${accent}18` : 'rgba(255,252,251,0.05)' }}
                    >
                      <div className="h-1 w-8 bg-cream/35" />
                      <div
                        className="mt-2 h-2.5 w-10"
                        style={{ backgroundColor: k === 2 ? accent : 'rgba(255,252,251,0.8)' }}
                      />
                    </div>
                  ))}
                </div>
                <div className="flex flex-1 items-end gap-2 border border-cream/15 bg-cream/[0.04] p-2.5">
                  {[38, 62, 48, 76, 65, 92, 80, 98].map((h, i) => (
                    <span
                      key={i}
                      className="flex-1"
                      style={{
                        height: `${h}%`,
                        backgroundColor: i >= 6 ? accent : 'rgba(255,252,251,0.28)',
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : motif === 'store' ? (
          <div className="flex h-full w-full flex-col border-x border-t border-cream/30 bg-primary-deep/90 p-3.5 transition-transform duration-500 group-hover:-translate-y-1">
            <div className="mb-3 flex items-center justify-between border-b border-cream/15 pb-2">
              <span className="font-mono text-[9px] tracking-wider text-cream/80">
                {host}
              </span>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-8 bg-cream/30" />
                <span className="px-1.5 py-0.5 font-mono text-[8px] font-medium text-primary-deep" style={{ backgroundColor: accent }}>
                  CART (3)
                </span>
              </div>
            </div>
            <div className="grid flex-1 grid-cols-3 gap-2.5">
              {[0, 1, 2].map((card) => (
                <div key={card} className="flex flex-col border border-cream/15 bg-cream/[0.04] p-2">
                  <div
                    className="flex-1 border border-cream/10"
                    style={{
                      background:
                        card === 0
                          ? `linear-gradient(135deg, ${accent}45, rgba(255,252,251,0.08))`
                          : 'linear-gradient(135deg, rgba(255,252,251,0.16), rgba(255,252,251,0.03))',
                    }}
                  />
                  <div className="mt-2 h-1.5 w-4/5 bg-cream/65" />
                  <div className="mt-1.5 flex items-center justify-between">
                    <span className="h-1.5 w-10" style={{ backgroundColor: accent }} />
                    <span className="h-2 w-2 border border-cream/40" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex h-full w-full flex-col border-x border-t border-cream/30 bg-primary-deep/90 p-3.5 transition-transform duration-500 group-hover:-translate-y-1">
            <div className="mb-3 flex items-center justify-between border-b border-cream/15 pb-2">
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5" style={{ backgroundColor: accent }} />
                <span className="h-1.5 w-1.5 bg-cream/35" />
                <span className="h-1.5 w-1.5 bg-cream/20" />
              </div>
              <span className="font-mono text-[9px] tracking-wider text-cream/65">
                {host}
              </span>
              <span className="h-1.5 w-8 bg-cream/25" />
            </div>
            <div className="grid flex-1 grid-cols-12 gap-3">
              <div className="col-span-7 flex flex-col justify-between">
                <div>
                  <span className="inline-block font-mono text-[8px] uppercase tracking-wider" style={{ color: accent }}>
                    {item.categoryLabel}
                  </span>
                  <div className="mt-1.5 h-3 w-11/12 bg-cream/85" />
                  <div className="mt-1.5 h-3 w-3/4 bg-cream/60" />
                  <div className="mt-2.5 h-1.5 w-full bg-cream/25" />
                  <div className="mt-1 h-1.5 w-4/5 bg-cream/20" />
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <span className="h-5 w-16" style={{ backgroundColor: accent }} />
                  <span className="h-5 w-14 border border-cream/35" />
                </div>
              </div>
              <div className="col-span-5 flex flex-col gap-2">
                <div
                  className="flex-1 border border-cream/20 p-2"
                  style={{ background: `linear-gradient(145deg, ${accent}30, rgba(255,252,251,0.06))` }}
                >
                  <div className="h-1.5 w-8 bg-cream/50" />
                  <div className="mt-2 h-2.5 w-12" style={{ backgroundColor: accent }} />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="h-9 border border-cream/15 bg-cream/[0.06]" />
                  <div className="h-9 border border-cream/15 bg-cream/[0.06]" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
