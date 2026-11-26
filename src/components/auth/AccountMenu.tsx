'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAppAuth } from './AuthProvider'

export function AccountMenu() {
  const { user, loading, logout } = useAppAuth()
  const router = useRouter()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  if (loading) return <span className="h-5 w-14 animate-pulse rounded bg-white/5" aria-label="Đang kiểm tra đăng nhập" />
  if (!user) return <Link className="whitespace-nowrap text-xs text-muted hover:text-brand" href="/login">Đăng nhập</Link>
  return <div className="relative flex items-center gap-2">
    <Link href="/premium" title={user.email} aria-label={`Tài khoản ${user.fullName}`} className="max-w-24 truncate text-xs text-stone-300 hover:text-brand"><i aria-hidden="true" className="fas fa-user-circle mr-1.5" /><span className="hidden xl:inline">{user.fullName}</span></Link>
    <button type="button" disabled={busy} aria-label="Đăng xuất" title="Đăng xuất" className="p-1 text-xs text-muted hover:text-brand" onClick={async () => {
      setBusy(true); setError('')
      try { await logout(); router.replace('/'); router.refresh() }
      catch { setError('Chưa thể đăng xuất. Thử lại nhé.') }
      finally { setBusy(false) }
    }}><i aria-hidden="true" className={`fas ${busy ? 'fa-spinner fa-spin' : 'fa-sign-out-alt'}`} /></button>
    {error && <span role="alert" className="absolute top-full right-0 mt-3 w-52 rounded border border-white/15 bg-surface p-3 text-xs text-orange-300">{error}</span>}
  </div>
}
