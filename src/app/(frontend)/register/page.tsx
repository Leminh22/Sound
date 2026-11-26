import { Suspense } from 'react'
import { AuthForm } from '@/components/auth/AuthForm'

export const metadata = { title: 'Đăng ký | SoundWave' }
export default function RegisterPage() {
  return <Suspense fallback={<div className="shell page-spacing text-sm text-muted">Đang mở trang đăng ký...</div>}><AuthForm mode="register" /></Suspense>
}
