import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null

export const isSupabaseConfigured = Boolean(supabase)

const notConfiguredError = {
  message:
    'Supabase belum dikonfigurasi. Tambahkan VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY di file .env',
}

export async function submitMessage(payload) {
  if (!supabase) {
    return { data: null, error: notConfiguredError }
  }
  // Jangan panggil .select() setelah .insert() karena role `anon` hanya punya izin INSERT (bukan SELECT)
  const { error } = await supabase.from('messages').insert([payload])
  return { data: error ? null : true, error }
}

export async function fetchMessages() {
  if (!supabase) {
    return { data: null, error: notConfiguredError }
  }
  const { data, error } = await supabase
    .from('messages')
    .select('*')
    .order('created_at', { ascending: false })
  return { data, error }
}

export async function updateMessageStatus(id, status) {
  if (!supabase) return { data: null, error: notConfiguredError }
  const { data, error } = await supabase
    .from('messages')
    .update({ status })
    .eq('id', id)
    .select('id, status')
    .single()
  return { data, error }
}

export async function getAdminSession() {
  if (!supabase) return { session: null, error: null }
  const { data, error } = await supabase.auth.getSession()
  return { session: data?.session ?? null, error }
}

export async function signInAdmin(email, password) {
  if (!supabase) return { data: null, error: notConfiguredError }
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  return { data, error }
}

export async function signOutAdmin() {
  if (!supabase) return
  await supabase.auth.signOut()
}

export function onAuthStateChange(callback) {
  if (!supabase) return () => {}
  const { data } = supabase.auth.onAuthStateChange((_event, session) => {
    callback(session)
  })
  return () => data.subscription.unsubscribe()
}
