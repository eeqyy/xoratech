import { useEffect, useState } from 'react'
import {
  isSupabaseConfigured,
  getAdminSession,
  signInAdmin,
  signOutAdmin,
  fetchMessages,
  updateMessageStatus,
  onAuthStateChange,
} from '../lib/supabase'

const statusBadgeStyles = {
  new: 'bg-primary/10 text-primary',
  read: 'bg-primary/[0.04] text-primary/65',
  done: 'bg-primary text-cream',
}

export default function AdminPage() {
  const [session, setSession] = useState(null)
  const [checkingAuth, setCheckingAuth] = useState(isSupabaseConfigured)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState([])
  const [updatingId, setUpdatingId] = useState(null)
  const [statusFilter, setStatusFilter] = useState('all')

  useEffect(() => {
    if (!isSupabaseConfigured) return
    let mounted = true
    getAdminSession().then(({ session: current }) => {
      if (!mounted) return
      setSession(current?.user ?? null)
      setCheckingAuth(false)
    })
    const unsubscribe = onAuthStateChange((s) => {
      setSession(s?.user ?? null)
      setCheckingAuth(false)
    })
    return () => {
      mounted = false
      unsubscribe?.()
    }
  }, [])

  useEffect(() => {
    if (session) loadMessages()
    else setMessages([])
  }, [session])

  const loadMessages = async () => {
    setError('')
    const { data, error: fetchError } = await fetchMessages()
    if (data) setMessages(data)
    if (fetchError) setError(fetchError.message)
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const { error: authError } = await signInAdmin(email, password)
    if (authError) setError(authError.message)
    setLoading(false)
  }

  const handleStatusChange = async (id, newStatus) => {
    setError('')
    const prev = messages
    setUpdatingId(id)
    setMessages((items) => items.map((m) => (m.id === id ? { ...m, status: newStatus } : m)))

    const { error: updateError } = await updateMessageStatus(id, newStatus)
    setUpdatingId(null)
    if (updateError) {
      setMessages(prev)
      setError(`Gagal memperbarui status: ${updateError.message}`)
    }
  }

  const formatDate = (iso) => {
    if (!iso) return '-'
    return new Date(iso).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })
  }

  const metaTags = (
    <>
      <title>Admin — Xora</title>
      <meta name="robots" content="noindex, nofollow" />
    </>
  )

  if (!isSupabaseConfigured) {
    return (
      <section data-nav-theme="light" className="bg-cream py-28">
        {metaTags}
        <div className="editorial-wrap max-w-2xl text-center">
          <h1 className="type-title text-primary">Halaman Admin</h1>
          <p className="type-body mt-4 text-primary/65">
            Supabase belum dikonfigurasi. Tambahkan <code>VITE_SUPABASE_URL</code> dan{' '}
            <code>VITE_SUPABASE_ANON_KEY</code> pada file <code>.env</code>, lalu jalankan migration SQL di{' '}
            <code>supabase/migrations/001_messages.sql</code>.
          </p>
        </div>
      </section>
    )
  }

  if (checkingAuth) {
    return (
      <section data-nav-theme="light" className="bg-cream py-28 text-center">
        {metaTags}
        <p className="type-label text-primary/55">Memeriksa sesi...</p>
      </section>
    )
  }

  if (!session) {
    return (
      <section data-nav-theme="light" className="bg-cream py-24 sm:py-32">
        {metaTags}
        <div className="editorial-wrap max-w-md">
          <div className="bg-primary/[0.03] p-8 sm:p-10">
            <h1 className="type-label text-primary">Login Admin</h1>
            <form onSubmit={handleLogin} className="mt-8 space-y-6">
              <div>
                <label className="type-label block text-primary/55" htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="type-body w-full border-b border-primary/25 bg-transparent py-3 outline-none transition-colors focus:border-primary"
                  placeholder="admin@xora.id"
                />
              </div>
              <div>
                <label className="type-label block text-primary/55" htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="type-body w-full border-b border-primary/25 bg-transparent py-3 outline-none transition-colors focus:border-primary"
                  placeholder="••••••••"
                />
              </div>
              {error && <p className="type-body bg-red-50 p-3 text-red-700">{error}</p>}
              <button
                type="submit"
                disabled={loading}
                className="type-body w-full border border-primary bg-primary py-3.5 font-medium text-cream transition-colors duration-300 hover:bg-primary-deep disabled:opacity-60"
              >
                {loading ? 'Memproses...' : 'Masuk'}
              </button>
            </form>
            <p className="type-label mt-6 normal-case tracking-[0.02em] text-primary/55">
              Akses khusus admin yang terdaftar pada tabel <code>public.admin_users</code>.
            </p>
          </div>
        </div>
      </section>
    )
  }

  const filtered = statusFilter === 'all' ? messages : messages.filter((m) => m.status === statusFilter)

  return (
    <section data-nav-theme="light" className="bg-cream py-20 sm:py-24">
      {metaTags}
      <div className="editorial-wrap">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="type-label text-primary/50">Dashboard Admin</p>
            <h1 className="type-title mt-2 text-primary">Pesan Masuk</h1>
            <p className="type-body mt-1 text-primary/60">{session.email}</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={loadMessages}
              className="type-label border border-primary/20 px-4 py-2 text-primary transition-colors hover:border-primary"
            >
              Muat Ulang
            </button>
            <button
              type="button"
              onClick={() => signOutAdmin()}
              className="type-label border border-primary/20 px-4 py-2 text-primary transition-colors hover:bg-primary hover:text-cream"
            >
              Keluar
            </button>
          </div>
        </div>

        {error && <div className="type-body mb-6 bg-red-50 p-4 text-red-700">{error}</div>}

        <div className="mb-12 flex flex-wrap gap-6">
          {['all', 'new', 'read', 'done'].map((f) => (
            <button
              type="button"
              key={f}
              onClick={() => setStatusFilter(f)}
              data-active={statusFilter === f ? 'true' : undefined}
              className={`type-label suki-link pb-1 ${
                statusFilter === f ? 'text-primary' : 'text-primary/50 hover:text-primary'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="type-body bg-primary/[0.03] p-14 text-center text-primary/55">
            Belum ada pesan masuk {statusFilter === 'all' ? '' : `dengan status "${statusFilter}"`}.
          </div>
        ) : (
          <div className="space-y-8">
            {filtered.map((m) => (
              <article key={m.id} className="bg-primary/[0.025] p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="type-sub text-primary">{m.name}</h2>
                      <span
                        className={`type-label px-2.5 py-0.5 ${
                          statusBadgeStyles[m.status] || statusBadgeStyles.read
                        }`}
                      >
                        {m.status}
                      </span>
                    </div>
                    <p className="type-label mt-1.5 normal-case tracking-[0.02em] text-primary/55">
                      {m.email} {m.phone && <span>· {m.phone}</span>} · {formatDate(m.created_at)}
                    </p>
                  </div>
                  <select
                    aria-label={`Ubah status pesan dari ${m.name}`}
                    disabled={updatingId === m.id}
                    value={m.status}
                    onChange={(e) => handleStatusChange(m.id, e.target.value)}
                    className="type-label border border-primary/20 bg-cream px-3 py-2 text-primary disabled:opacity-50"
                  >
                    <option value="new">Baru (new)</option>
                    <option value="read">Dibaca (read)</option>
                    <option value="done">Selesai (done)</option>
                  </select>
                </div>
                {(m.service || m.budget) && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {m.service && (
                      <span className="type-label bg-primary/[0.06] px-2.5 py-1 normal-case tracking-[0.02em] text-primary">
                        Layanan: {m.service}
                      </span>
                    )}
                    {m.budget && (
                      <span className="type-label bg-primary/[0.06] px-2.5 py-1 normal-case tracking-[0.02em] text-primary">
                        Budget: {m.budget}
                      </span>
                    )}
                  </div>
                )}
                <p className="type-body mt-4 max-w-3xl whitespace-pre-wrap text-primary/80">
                  {m.message}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
