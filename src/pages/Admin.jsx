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
  new: 'border border-primary/40 bg-primary/10 text-primary',
  read: 'border border-primary/20 bg-cream text-primary/70',
  done: 'border border-primary bg-primary text-cream',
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
      <section className="border-b-2 border-primary/10 bg-cream py-20">
        {metaTags}
        <div className="mx-auto max-w-2xl px-4 text-center">
          <h1 className="text-3xl font-bold">Halaman Admin</h1>
          <p className="mt-4 text-primary/60">
            Supabase belum dikonfigurasi. Tambahkan <code className="border border-primary/15 bg-primary/5 px-1.5 py-0.5">VITE_SUPABASE_URL</code> dan{' '}
            <code className="border border-primary/15 bg-primary/5 px-1.5 py-0.5">VITE_SUPABASE_ANON_KEY</code> pada file{' '}
            <code className="border border-primary/15 bg-primary/5 px-1.5 py-0.5">.env</code>, lalu jalankan migration SQL di{' '}
            <code className="border border-primary/15 bg-primary/5 px-1.5 py-0.5">supabase/migrations/001_messages.sql</code>.
          </p>
        </div>
      </section>
    )
  }

  if (checkingAuth) {
    return (
      <section className="bg-cream py-24 text-center">
        {metaTags}
        <p className="font-pixel text-xl uppercase tracking-widest text-primary/70">Memeriksa sesi...</p>
      </section>
    )
  }

  if (!session) {
    return (
      <section className="bg-cream py-20">
        {metaTags}
        <div className="mx-auto max-w-md px-4">
          <div className="border-2 border-primary/25 bg-cream p-8 shadow-[4px_4px_0_0_#093FB4]">
            <h1 className="font-pixel text-2xl uppercase tracking-widest text-primary">Login Admin</h1>
            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-semibold" htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full border-2 border-primary/25 bg-cream px-4 py-3 text-sm outline-none focus:border-primary focus:shadow-[2px_2px_0_0_#093FB4]"
                  placeholder="admin@xora.id"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold" htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full border-2 border-primary/25 bg-cream px-4 py-3 text-sm outline-none focus:border-primary focus:shadow-[2px_2px_0_0_#093FB4]"
                  placeholder="••••••••"
                />
              </div>
              {error && <p className="border-2 border-red-400 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
              <button
                type="submit"
                disabled={loading}
                className="w-full border-2 border-primary/25 bg-primary py-3 text-sm font-bold uppercase tracking-wide text-cream shadow-[2px_2px_0_0_#093FB4] transition-colors hover:brightness-110 disabled:opacity-60"
              >
                {loading ? 'Memproses...' : 'Masuk'}
              </button>
            </form>
            <p className="mt-4 text-xs text-primary/60">
              Akses khusus admin yang terdaftar pada tabel <code>public.admin_users</code>.
            </p>
          </div>
        </div>
      </section>
    )
  }

  const filtered = statusFilter === 'all' ? messages : messages.filter((m) => m.status === statusFilter)

  return (
    <section className="bg-cream py-16">
      {metaTags}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-pixel text-2xl uppercase tracking-widest text-primary">Dashboard Admin</h1>
            <p className="mt-1 text-sm text-primary/60">Selamat datang, {session.email}</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={loadMessages}
              className="border-2 border-primary/25 bg-cream px-4 py-2.5 text-sm font-semibold uppercase tracking-wide text-primary transition-colors hover:bg-primary/5"
            >
              Muat Ulang
            </button>
            <button
              type="button"
              onClick={() => signOutAdmin()}
              className="border-2 border-primary/25 bg-cream px-5 py-2.5 text-sm font-semibold uppercase tracking-wide transition-colors hover:bg-primary hover:text-cream"
            >
              Keluar
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-6 border-2 border-red-400 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="mb-6 flex flex-wrap gap-3">
          {['all', 'new', 'read', 'done'].map((f) => (
            <button
              type="button"
              key={f}
              onClick={() => setStatusFilter(f)}
              className={`border-2 px-4 py-2 font-pixel text-base uppercase tracking-widest ${
                statusFilter === f ? 'border-primary bg-primary text-cream' : 'border-primary/25 bg-cream text-primary hover:bg-primary/5'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="border-2 border-dashed border-primary/25 bg-cream p-12 text-center text-primary/60">
            Belum ada pesan masuk {statusFilter === 'all' ? '' : `dengan status "${statusFilter}"`}.
          </div>
        ) : (
          <div className="space-y-5">
            {filtered.map((m) => (
              <article key={m.id} className="border-2 border-primary/25 bg-cream p-6 shadow-[4px_4px_0_0_#093FB4]">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="text-lg font-bold">{m.name}</h2>
                      <span
                        className={`px-2 py-0.5 font-pixel text-base uppercase tracking-wider ${
                          statusBadgeStyles[m.status] || statusBadgeStyles.read
                        }`}
                      >
                        {m.status}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-primary/60">
                      {m.email} {m.phone && <span>• {m.phone}</span>} • {formatDate(m.created_at)}
                    </p>
                  </div>
                  <select
                    aria-label={`Ubah status pesan dari ${m.name}`}
                    disabled={updatingId === m.id}
                    value={m.status}
                    onChange={(e) => handleStatusChange(m.id, e.target.value)}
                    className="border-2 border-primary/25 bg-cream px-3 py-2 text-sm disabled:opacity-50"
                  >
                    <option value="new">Baru (new)</option>
                    <option value="read">Dibaca (read)</option>
                    <option value="done">Selesai (done)</option>
                  </select>
                </div>
                {(m.service || m.budget) && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {m.service && (
                      <span className="border border-primary/30 px-2 py-0.5 text-sm text-primary">Layanan: {m.service}</span>
                    )}
                    {m.budget && (
                      <span className="border border-primary/30 px-2 py-0.5 text-sm text-primary">Budget: {m.budget}</span>
                    )}
                  </div>
                )}
                <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed">{m.message}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
