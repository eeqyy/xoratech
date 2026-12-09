import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { PageHeader } from '../components/ui/SectionHeader'
import { PixelTag } from '../components/ui/Button.jsx'
import Icon from '../components/ui/Icon'
import PixelArrow from '../components/ui/PixelArrow'
import { submitMessage, isSupabaseConfigured } from '../lib/supabase'
import { allServices } from '../data/services'
import { site, getWhatsAppUrl } from '../data/site'
import { EASE } from '../components/motion/constants'

const budgets = ['< 1 Juta', '1 - 5 Juta', '5 - 20 Juta', '> 20 Juta', 'Belum Tahu']

const allServiceOptions = allServices.flatMap((cat) =>
  cat.services.map((s) => ({
    value: `${cat.title} — ${s.title}`,
    title: s.title,
    slug: s.slug,
  }))
)

function resolveInitialService(param) {
  if (!param) return ''
  const needle = param.trim().toLowerCase()
  const match = allServiceOptions.find(
    (opt) =>
      opt.value.toLowerCase() === needle ||
      opt.title.toLowerCase() === needle ||
      opt.slug.toLowerCase() === needle
  )
  return match ? match.value : ''
}

const initialForm = {
  name: '',
  email: '',
  phone: '',
  service: '',
  budget: '',
  message: '',
  website: '', // honeypot anti-spam
}

export default function KontakPage() {
  const [params] = useSearchParams()
  const [form, setForm] = useState(() => ({
    ...initialForm,
    service: resolveInitialService(params.get('layanan')),
  }))
  const [status, setStatus] = useState({ type: '', message: '' })
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus({ type: '', message: '' })

    if (form.website.trim()) {
      setStatus({
        type: 'success',
        message: 'Terima kasih! Pesan Anda sudah terkirim. Kami akan segera menghubungi Anda.',
      })
      setForm(initialForm)
      return
    }

    setSubmitting(true)

    const { website: _hp, ...cleanForm } = form
    const result = await submitMessage({
      name: cleanForm.name.trim(),
      email: cleanForm.email.trim(),
      phone: cleanForm.phone.trim() || null,
      service: cleanForm.service || null,
      budget: cleanForm.budget || null,
      message: cleanForm.message.trim(),
    })

    setSubmitting(false)
    if (result.error) {
      setStatus({
        type: 'error',
        message: result.error.message || 'Gagal mengirim pesan. Silakan coba lagi atau hubungi via WhatsApp.',
      })
    } else {
      setStatus({
        type: 'success',
        message: 'Terima kasih! Pesan Anda sudah terkirim. Kami akan segera menghubungi Anda.',
      })
      setForm(initialForm)
    }
  }

  const inputCls =
    'w-full border-b border-primary/25 bg-transparent px-0 py-3 text-sm text-primary placeholder:text-primary/40 outline-none transition-colors duration-300 focus:border-primary'
  const labelCls =
    'block font-mono text-[11px] uppercase tracking-[0.16em] text-primary/60'

  const contactCards = [
    { label: 'Email', value: site.email, href: `mailto:${site.email}`, external: false },
    { label: 'WhatsApp', value: site.whatsappDisplay, href: getWhatsAppUrl(), external: true },
    { label: 'Alamat', value: site.address, href: null, external: false },
  ]

  return (
    <div>
      <title>Kontak &amp; Konsultasi Gratis — Xora</title>
      <meta
        name="description"
        content="Hubungi tim Xora untuk konsultasi gratis pengembangan website, aplikasi mobile/web, dan solusi IT. Respon dalam 1x24 jam kerja."
      />

      <PageHeader
        index="04"
        kicker="Kontak"
        titleLines={['Mari kita mulai', 'proyek Anda']}
        description="Ceritakan kebutuhan Anda secara singkat. Tim kami akan menghubungi kembali dalam 1×24 jam kerja."
      />

      <section data-nav-theme="light" className="bg-cream py-14 sm:py-20">
        <div className="editorial-wrap">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary/55">
                Info Kontak
              </h2>
              <div className="mt-6 divide-y divide-primary/12 border-y border-primary/12">
                {contactCards.map(({ label, value, href, external }) => (
                  <div key={label} className="py-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-primary/50">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="suki-link mt-1.5 text-base font-medium text-primary"
                      >
                        {value}{external ? ' ↗' : ''}
                      </a>
                    ) : (
                      <p className="mt-1.5 text-base font-medium text-primary">{value}</p>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                <PixelTag>Fast Response</PixelTag>
                <PixelTag>Gratis Estimasi</PixelTag>
              </div>
            </div>

            <div className="lg:col-span-8">
              <form
                onSubmit={handleSubmit}
                className="border-t border-primary/15 pt-8 lg:pl-8"
              >
                {!isSupabaseConfigured && (
                  <div className="mb-8 border border-amber-500/60 bg-amber-50/70 p-4 text-sm text-amber-900">
                    <strong>Mode demo:</strong> tambahkan <code>VITE_SUPABASE_URL</code> &amp;{' '}
                    <code>VITE_SUPABASE_ANON_KEY</code> di file <code>.env</code> untuk menyimpan pesan ke database.
                  </div>
                )}

                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid gap-8 sm:grid-cols-2">
                  <div>
                    <label className={labelCls} htmlFor="name">Nama</label>
                    <input
                      id="name"
                      name="name"
                      required
                      maxLength={120}
                      autoComplete="name"
                      value={form.name}
                      onChange={handleChange}
                      className={inputCls}
                      placeholder="Nama lengkap Anda"
                    />
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="email">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      maxLength={254}
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      className={inputCls}
                      placeholder="email@perusahaan.com"
                    />
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="phone">No. WhatsApp</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      maxLength={40}
                      autoComplete="tel"
                      value={form.phone}
                      onChange={handleChange}
                      className={inputCls}
                      placeholder={site.whatsappDisplay}
                    />
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="budget">Estimasi Budget</label>
                    <select id="budget" name="budget" value={form.budget} onChange={handleChange} className={inputCls}>
                      <option value="">Pilih range budget</option>
                      {budgets.map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-8">
                  <label className={labelCls} htmlFor="service">Layanan yang diinginkan</label>
                  <select id="service" name="service" value={form.service} onChange={handleChange} className={inputCls}>
                    <option value="">— Pilih layanan —</option>
                    {allServiceOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.value}</option>
                    ))}
                  </select>
                </div>

                <div className="mt-8">
                  <label className={labelCls} htmlFor="message">Keperluan</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    maxLength={5000}
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    className={inputCls}
                    placeholder="Ceritakan singkat tentang proyek, target, dan deadline yang Anda inginkan..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="group mt-10 inline-flex w-full items-center justify-center gap-3 border border-primary bg-primary px-8 py-4 text-sm font-medium text-cream transition-colors duration-300 hover:bg-primary-deep hover:border-primary-deep disabled:opacity-60 sm:w-auto"
                >
                  {submitting ? (
                    <>
                      <span className="h-3 w-3 animate-spin border border-cream/40 border-t-cream" />
                      Mengirim...
                    </>
                  ) : (
                    <>
                      <span>Kirim Pesan</span>
                      <PixelArrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {status.message && (
          <motion.div
            key="toast"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: EASE }}
            className={`fixed right-6 top-20 z-[70] flex max-w-sm items-start gap-3 border p-4 ${
              status.type === 'success'
                ? 'border-primary bg-cream text-primary'
                : 'border-red-500 bg-cream text-red-700'
            }`}
          >
            <span
              className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center text-cream ${
                status.type === 'success' ? 'bg-primary' : 'bg-red-600'
              }`}
            >
              {status.type === 'success' ? (
                <Icon name="check" className="h-3.5 w-3.5" />
              ) : (
                <span className="text-xs font-bold leading-none">!</span>
              )}
            </span>
            <p className="text-sm leading-relaxed">{status.message}</p>
            <button
              type="button"
              onClick={() => setStatus({ type: '', message: '' })}
              className="ml-auto opacity-55 transition-opacity hover:opacity-100"
              aria-label="Tutup notifikasi"
            >
              <Icon name="close" className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
