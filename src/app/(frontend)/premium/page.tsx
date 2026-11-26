import Link from 'next/link'
import { redirect } from 'next/navigation'
import { appAuth } from '@/lib/app-auth'
import { premiumDestination } from '@/lib/auth-input'
import policy from '@/soundwave/data/policy.json'

export const metadata = { title: 'Gói dịch vụ của bạn | SoundWave', robots: { index: false, follow: false } }

export default async function PremiumPage({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const params = await searchParams
  const safePlan = new URLSearchParams(premiumDestination(params.plan).split('?')[1]).get('plan')
  const selected = policy.plans.find(plan => plan.name === safePlan) ?? policy.plans[1]
  const user = await appAuth.currentUser()
  if (!user) redirect(`/login?plan=${encodeURIComponent(selected.name)}`)
  return <section className="shell page-spacing">
    <div className="mx-auto max-w-2xl">
      <p className="eyebrow">SoundWave · Gói dịch vụ</p>
      <h1 className="page-title">Chào {user.fullName},<br /><span className="text-brand">tiếp tục cùng âm nhạc.</span></h1>
      <p className="mb-7 text-sm text-muted">Bạn đã đăng nhập bằng {user.email}.</p>
      <div className="rounded-xl border border-brand/30 bg-surface p-6 md:p-8">
        <div className="flex items-start justify-between gap-4"><div><p className="eyebrow">Gói bạn đã chọn</p><h2 className="mt-3 text-2xl font-bold">{selected.name}</h2></div><strong className="text-lg text-brand">{selected.price}</strong></div>
        <ul className="my-6 space-y-3">{selected.features.map(feature => <li className="flex items-center gap-3 text-sm text-stone-300" key={feature}><i className="fas fa-check text-xs text-brand" aria-hidden="true" />{feature}</li>)}</ul>
        <div className="rounded-lg border border-white/10 bg-canvas p-4 text-xs leading-7 text-muted"><p className="font-semibold text-stone-200">Chưa phát sinh thanh toán</p><p>Tài khoản của bạn đã sẵn sàng. Website chưa kết nối cổng thanh toán nên gói này chưa được kích hoạt và bạn chưa bị thu phí.</p></div>
        <div className="mt-6 flex flex-wrap gap-3"><Link className="button-primary" href={`/contact.html?plan=${encodeURIComponent(selected.name)}`}>Liên hệ hoàn tất tư vấn<i className="fas fa-arrow-right text-xs" aria-hidden="true" /></Link><Link className="button-secondary" href="/policy-terms.html#premium">Đổi gói</Link></div>
      </div>
      <Link className="mt-6 inline-flex items-center gap-2 text-xs text-muted hover:text-brand" href="/player.html"><i className="fas fa-headphones" aria-hidden="true" />Tiếp tục nghe nhạc</Link>
    </div>
  </section>
}
