'use client';

import Image from 'next/image';

import { useState } from 'react';
import Link from 'next/link';
import about from '../data/about.json';
import article from '../data/article.json';
import policy from '../data/policy.json';
import { Icon } from '../components/Icon';
import { StudioMap } from '@/components/StudioMap';

export function About() {
  return <div className="shell page-spacing">
    <header className="max-w-3xl pb-10"><p className="eyebrow">Chúng tôi là SoundWave</p><h1 className="page-title">Kết nối nghệ sĩ độc lập với <span className="text-brand">những tâm hồn</span> yêu âm nhạc.</h1><p className="max-w-2xl text-sm leading-7 text-muted">{about.description}</p></header>
    <section aria-label="Giá trị của SoundWave" className="grid divide-y divide-white/10 border-y border-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">{about.missions.map(mission => <article key={mission.title} className="px-5 py-7 md:px-7"><h2 className="mb-4 text-xl font-semibold">{mission.title}</h2><p className="text-sm leading-7 text-muted">{mission.description}</p></article>)}</section>
    <section className="pt-12"><p className="eyebrow">Những người tạo nên SoundWave</p><h2 className="section-title mb-9">Gặp gỡ đội ngũ</h2><div className="grid gap-7 md:grid-cols-3">{about.team.map(member => <article key={member.name}><Image width={1200} height={800} src={member.image} alt={member.name} className="aspect-[1.1] w-full object-cover grayscale-25 transition hover:grayscale-0" loading="lazy" /><h3 className="mt-5 text-lg font-semibold">{member.name}</h3><p className="mt-2 text-xs text-muted">{member.role}</p><div className="mt-4 flex gap-3">{member.socials.map(social => <a key={social.label} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={`${social.label} của ${member.name}`} className="grid h-8 w-8 place-items-center rounded-full border border-white/20 text-xs text-muted transition hover:border-brand hover:text-brand"><i aria-hidden="true" className={`fab fa-${social.label.toLowerCase()}`} /></a>)}</div></article>)}</div><div className="mt-14 text-center"><Link className="button-secondary" href="/contact.html">Làm việc cùng chúng tôi <Icon name="arrow-right" /></Link></div></section>
  </div>;
}

export function Article() {
  return <article className="page-spacing">
    <header className="shell max-w-3xl text-center"><p className="eyebrow">SoundWave Stories · Phỏng vấn</p><h1 className="mt-4 mb-5 text-3xl leading-tight font-bold tracking-[-.04em] md:text-[38px] 2xl:text-5xl">{article.title}</h1><p className="mx-auto max-w-2xl text-sm leading-7 text-muted">{article.lead}</p><div className="my-6 flex items-center justify-center gap-3 text-left text-xs leading-6 text-muted"><Image width={1200} height={800} src="/images/team-1.jpg" alt="" className="h-10 w-10 rounded-full object-cover" /><p>Thực hiện bởi <strong className="text-white">{article.author}</strong><br /><time dateTime="2026-04-18">{article.date}</time> · 8 phút đọc</p></div></header>
    <figure className="shell"><Image width={1200} height={800} src={article.image} alt="Nghệ sĩ biểu diễn trong ánh đèn sân khấu" className="h-[240px] w-full md:h-[340px] 2xl:h-[420px] object-cover" /><figcaption className="mt-3 text-xs text-muted">{article.caption}</figcaption></figure>
    <div className="shell mt-10 max-w-[700px] font-heading text-sm leading-7 text-stone-300">{article.blocks.map((block, index) => block.type === 'h2' ? <h2 key={index} className="mt-8 mb-4 text-2xl leading-tight font-bold text-white">{block.text}</h2> : block.type === 'blockquote' ? <blockquote key={index} className="my-7 border-l-2 border-brand py-2 pl-5 text-xl leading-relaxed font-semibold text-white">{block.text}</blockquote> : <p key={index} className="mb-6">{block.text}</p>)}<Link className="button-primary mt-4" href="/album-songs.html">Nghe album mới <Icon name="arrow-right" /></Link></div>
  </article>;
}

export function Contact() {
  const [draft, setDraft] = useState(null);
  function prepareMessage(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `[SoundWave] ${data.get('type')} — ${data.get('name')}`;
    const body = `Họ và tên: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`;
    setDraft(`mailto:hello@soundwave.vn?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
  }
  return <div className="shell page-spacing grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-14">
    <section><p className="eyebrow">Kết nối với SoundWave</p><h1 className="page-title">Chúng tôi luôn<br /><span className="text-brand">lắng nghe.</span></h1><p className="max-w-lg text-sm leading-8 text-muted">Bạn là nghệ sĩ muốn hợp tác, hay đơn giản có một ý tưởng tuyệt vời? Hãy gửi cho chúng tôi một lời nhắn.</p>
      <ul className="my-7 space-y-4">{[['envelope', 'Email', 'hello@soundwave.vn', 'mailto:hello@soundwave.vn'], ['phone', 'Hotline', '19001234', 'tel:19001234'], ['map-marker-alt', 'Studio', '28 Nguyễn Văn Bình, Q.1, TP.HCM', null]].map(([icon, label, value, href]) => <li key={label} className="flex items-center gap-4"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-brand"><Icon name={icon} /></span><div><p className="mb-1 text-xs text-muted">{label}</p>{href ? <a className="text-sm hover:text-brand" href={href}>{value}</a> : <p className="text-sm">{value}</p>}</div></li>)}</ul>
      <StudioMap />
    </section>
    <form onSubmit={prepareMessage} onChange={() => setDraft(null)} className="flex flex-col gap-4 self-start rounded border border-white/10 bg-surface p-5 md:p-7">
      <h2 className="text-2xl font-bold tracking-tight">Gửi lời nhắn</h2><p className="text-xs leading-6 text-muted">Biểu mẫu giúp soạn email trên thiết bị của bạn. Website không lưu hoặc tự gửi thông tin.</p>
      <label className="grid gap-2 text-xs text-muted">Họ và tên<input className="input-field" name="name" autoComplete="name" required placeholder="Tên của bạn" /></label>
      <label className="grid gap-2 text-xs text-muted">Email<input className="input-field" name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
      <label className="grid gap-2 text-xs text-muted">Loại yêu cầu<select className="input-field" name="type">{['Hợp tác nghệ sĩ', 'Góp ý sản phẩm', 'Truyền thông & báo chí', 'Khác'].map(value => <option key={value}>{value}</option>)}</select></label>
      <label className="grid gap-2 text-xs text-muted">Nội dung<textarea className="input-field min-h-28 resize-y" name="message" rows={5} required placeholder="Hãy kể cho chúng tôi nghe..." /></label>
      <button type="submit" className="button-primary">Soạn lời nhắn <Icon name="arrow-right" /></button>
      {draft && <div role="status" className="rounded border border-brand/30 bg-brand/5 p-4 text-sm leading-7"><p>Lời nhắn đã sẵn sàng. Mở ứng dụng email để kiểm tra và gửi.</p><a className="mt-2 inline-block font-semibold text-brand underline" href={draft}>Mở ứng dụng email <Icon name="external-link-alt" className="ml-1" /></a></div>}
    </form>
  </div>;
}

export function Policy() {
  return <div className="shell page-spacing"><header className="border-b border-white/10 pb-8"><p className="eyebrow">Minh bạch & tôn trọng</p><h1 className="page-title">Chính sách &<br /><span className="text-brand">Điều khoản</span></h1><p className="text-xs text-muted">Cập nhật lần cuối: 18 tháng 04, 2026</p></header>
    <div className="grid gap-8 pt-9 lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-12">
      <nav aria-label="Mục lục chính sách" className="flex flex-wrap gap-x-5 gap-y-3 self-start lg:sticky lg:top-24 lg:flex-col">{policy.sections.map(section => <a href={`#${section.id}`} key={section.id} className="border-b border-white/10 py-3 text-sm text-muted hover:text-brand">{section.id === 'premium' ? 'Gói Premium' : section.title}</a>)}</nav>
      <div>{policy.sections.map(section => <article id={section.id} key={section.id} className="mb-10 scroll-mt-24"><h2 className="mb-5 text-2xl font-bold tracking-tight">{section.title}</h2>{section.blocks.map((block, index) => block.type === 'h3' ? <h3 key={index} className="mt-7 mb-3 text-lg font-semibold">{block.text}</h3> : <p key={index} className="mb-4 text-sm leading-8 text-muted">{block.text}</p>)}
        {section.id === 'premium' && <><p className="text-xs leading-6 text-muted">Đăng nhập hoặc tạo tài khoản để tiếp tục tư vấn gói phù hợp. Việc tạo tài khoản không phát sinh phí; cổng thanh toán và nghe offline chưa được kết nối.</p><div className="mt-7 grid gap-4 md:grid-cols-3">{policy.plans.map(plan => <div key={plan.name} className={`flex flex-col gap-5 rounded border p-6 ${plan.name === 'Premium' ? 'border-brand bg-[#1d1410]' : 'border-white/10 bg-surface'}`}><h3 className="text-lg font-semibold">{plan.name}</h3><p className="text-xl font-bold">{plan.price}</p><ul className="mb-4 space-y-3">{plan.features.map(feature => <li key={feature} className="flex items-start gap-2 text-xs leading-6 text-muted"><Icon name="check" className="mt-1.5 text-brand" />{feature}</li>)}</ul><Link href={`/login?plan=${encodeURIComponent(plan.name)}`} className={`${plan.name === 'Premium' ? 'button-primary' : 'button-secondary'} mt-auto min-h-10 px-3 text-xs`}>Liên hệ tư vấn</Link></div>)}</div></>}
      </article>)}</div>
    </div>
  </div>;
}

export function NotFound() {
  return <div className="shell py-24 text-center"><p className="eyebrow">Lỗi 404</p><h1 className="page-title">Lạc nhịp một chút.</h1><p className="mb-8 text-muted">Trang bạn đang tìm không tồn tại. Cùng trở lại với âm nhạc nhé.</p><Link href="/" className="button-primary">Về trang chủ <Icon name="arrow-right" /></Link></div>;
}
