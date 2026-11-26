'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { premiumDestination, planNames } from '@/lib/auth-input'
import { useAppAuth } from './AuthProvider'

export function AuthForm({ mode }: { mode: 'login' | 'register' }) {
  const registering = mode === 'register'
  const params = useSearchParams()
  const plan = (planNames as readonly string[]).includes(params.get('plan') ?? '') ? params.get('plan')! : 'Premium'
  const query = `?plan=${encodeURIComponent(plan)}`
  const router = useRouter()
  const { refresh, user } = useAppAuth()
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [busy, setBusy] = useState(false)
  const [visible, setVisible] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    const form = new FormData(event.currentTarget)
    const input = {
      email: form.get('email'),
      password: form.get('password'),
      ...(registering ? { fullName: form.get('fullName'), confirmPassword: form.get('confirmPassword'), acceptedTerms: form.get('acceptedTerms') === 'on' } : {}),
    }
    setBusy(true); setErrors({})
    try {
      const response = await fetch(`/api/app-auth/${mode}`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      })
      const result = await response.json()
      if (!response.ok) { setErrors(result.errors ?? { form: 'Chưa thể tiếp tục. Vui lòng thử lại.' }); return }
      await refresh()
      router.replace(premiumDestination(plan))
      router.refresh()
    } catch {
      setErrors({ form: 'Kết nối bị gián đoạn. Vui lòng thử lại.' })
    } finally { setBusy(false) }
  }

  function fieldError(key: string) {
    return errors[key] ? <span id={`${key}-error`} className="text-xs text-orange-300">{errors[key]}</span> : null
  }

  return <section className="shell page-spacing">
    <div className="mx-auto grid max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-surface lg:grid-cols-[.85fr_1.15fr]">
      <aside className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#29180f] via-[#181313] to-surface p-7 lg:border-r lg:border-b-0 lg:p-9">
        <span className="mb-7 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-brand/30 bg-brand/10 text-brand"><i className="fas fa-headphones-alt text-lg" aria-hidden="true" /></span>
        <p className="eyebrow">SoundWave · Tài khoản của bạn</p>
        <h1 className="mt-4 text-3xl leading-tight font-bold tracking-tight">{registering ? 'Bắt đầu một' : 'Chào mừng bạn'}<br /><span className="text-brand">{registering ? 'nhịp điệu mới.' : 'trở lại.'}</span></h1>
        <p className="mt-5 text-sm leading-7 text-muted">Một tài khoản, những giai điệu bạn yêu. Đăng nhập để tiếp tục với gói {plan} đã chọn.</p>
        <ul className="mt-7 space-y-4 text-xs text-stone-300">
          <li className="flex gap-3"><i className="fas fa-check text-brand" aria-hidden="true" />Tài khoản được lưu trữ an toàn</li>
          <li className="flex gap-3"><i className="fas fa-check text-brand" aria-hidden="true" />Quay lại đúng gói bạn đang quan tâm</li>
          <li className="flex gap-3"><i className="fas fa-lock text-brand" aria-hidden="true" />Không tự động thu phí khi đăng ký</li>
        </ul>
        <Link href="/policy-terms.html#premium" className="mt-8 inline-flex items-center gap-2 text-xs text-muted hover:text-brand"><i className="fas fa-arrow-left" aria-hidden="true" />Xem lại các gói dịch vụ</Link>
      </aside>
      <div className="p-6 md:p-8 lg:p-9">
        <nav aria-label="Đăng nhập hoặc đăng ký" className="mb-7 flex rounded-lg bg-canvas p-1">
          <Link href={`/login${query}`} aria-current={!registering ? 'page' : undefined} className={`flex-1 rounded-md px-3 py-2.5 text-center text-xs font-semibold ${!registering ? 'bg-white/10 text-white' : 'text-muted hover:text-white'}`}>Đăng nhập</Link>
          <Link href={`/register${query}`} aria-current={registering ? 'page' : undefined} className={`flex-1 rounded-md px-3 py-2.5 text-center text-xs font-semibold ${registering ? 'bg-white/10 text-white' : 'text-muted hover:text-white'}`}>Đăng ký</Link>
        </nav>
        <h2 className="text-xl font-bold">{registering ? 'Tạo tài khoản SoundWave' : 'Đăng nhập tài khoản'}</h2>
        <p className="mt-2 mb-6 text-xs leading-6 text-muted">{registering ? 'Chỉ vài thông tin để bắt đầu. Không cần thẻ ngân hàng.' : 'Nhập email và mật khẩu để tiếp tục.'}</p>
        {user && <p className="mb-5 rounded border border-brand/20 bg-brand/5 p-3 text-xs leading-6">Bạn đang đăng nhập với {user.email}. <Link href={premiumDestination(plan)} className="text-brand underline">Tiếp tục với gói {plan}</Link></p>}
        <form onSubmit={submit} className="space-y-4">
          {registering && <label className="grid gap-2 text-xs text-stone-300">Họ và tên<input className="input-field" name="fullName" autoComplete="name" placeholder="Tên của bạn" required minLength={2} maxLength={80} aria-invalid={Boolean(errors.fullName)} aria-describedby={errors.fullName ? 'fullName-error' : undefined} />{fieldError('fullName')}</label>}
          <label className="grid gap-2 text-xs text-stone-300">Email<input className="input-field" name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} />{fieldError('email')}</label>
          <label className="grid gap-2 text-xs text-stone-300">Mật khẩu<span className="relative"><input className="input-field pr-11" name="password" type={visible ? 'text' : 'password'} autoComplete={registering ? 'new-password' : 'current-password'} placeholder={registering ? 'Tối thiểu 8 ký tự' : 'Mật khẩu của bạn'} required minLength={registering ? 8 : 1} maxLength={128} aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? 'password-error' : undefined} /><button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'} aria-pressed={visible} className="absolute top-0 right-0 h-full px-3 text-muted hover:text-white"><i aria-hidden="true" className={`fas ${visible ? 'fa-eye-slash' : 'fa-eye'}`} /></button></span>{fieldError('password')}</label>
          {registering && <><label className="grid gap-2 text-xs text-stone-300">Xác nhận mật khẩu<input className="input-field" name="confirmPassword" type={visible ? 'text' : 'password'} autoComplete="new-password" required minLength={8} maxLength={128} placeholder="Nhập lại mật khẩu" aria-invalid={Boolean(errors.confirmPassword)} aria-describedby={errors.confirmPassword ? 'confirmPassword-error' : undefined} />{fieldError('confirmPassword')}</label>
            <label className="flex items-start gap-2.5 text-xs leading-6 text-muted"><input className="mt-1.5 accent-orange-500" name="acceptedTerms" type="checkbox" required /><span>Tôi đồng ý với <Link href="/policy-terms.html#terms" target="_blank" className="text-stone-200 underline">Điều khoản</Link> và <Link href="/policy-terms.html#privacy" target="_blank" className="text-stone-200 underline">Chính sách bảo mật</Link>.</span></label>{fieldError('acceptedTerms')}</>}
          {errors.form && <p role="alert" className="rounded border border-orange-400/25 bg-orange-400/5 p-3 text-xs leading-6 text-orange-300">{errors.form}</p>}
          <button className="button-primary w-full" type="submit" disabled={busy}>{busy ? <><i className="fas fa-spinner fa-spin" aria-hidden="true" />Đang xử lý...</> : <>{registering ? 'Tạo tài khoản & tiếp tục' : 'Đăng nhập & tiếp tục'}<i className="fas fa-arrow-right text-xs" aria-hidden="true" /></>}</button>
        </form>
        <p className="mt-5 text-center text-xs text-muted">{registering ? 'Đã có tài khoản? ' : 'Chưa có tài khoản? '}<Link className="font-semibold text-brand hover:underline" href={`${registering ? '/login' : '/register'}${query}`}>{registering ? 'Đăng nhập' : 'Đăng ký ngay'}</Link></p>
      </div>
    </div>
  </section>
}
