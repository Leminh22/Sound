import { Suspense } from 'react'
import { AuthForm } from '@/components/auth/AuthForm'

export const metadata = { title: 'Đăng nhập | SoundWave' }
export default function LoginPage() {
  return <Suspense fallback={<div className="shell page-spacing text-sm text-muted">Đang mở trang đăng nhập...</div>}><AuthForm mode="login" /></Suspense>
}
