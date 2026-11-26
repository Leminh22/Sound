'use client';

import Image from 'next/image';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import site from '../data/site.json';
import songs from '../data/songs.json';
import { TrackList } from '../components/TrackList';
import { Icon } from '../components/Icon';

export function Home() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setActive(index => (index + 1) % site.slides.length), 6500);
    return () => window.clearInterval(timer);
  }, []);
  const slide = site.slides[active];

  return <>
    <section aria-label="Nội dung nổi bật" aria-roledescription="carousel" className="relative isolate flex min-h-[480px] overflow-hidden md:min-h-[500px] 2xl:min-h-[600px]">
      {site.slides.map((item, index) => <Image width={1200} height={800} key={item.image} src={item.image} alt={index === active ? item.alt : ''} aria-hidden={index !== active} className={`absolute inset-0 -z-20 h-full w-full object-cover object-[65%_center] transition-opacity duration-1000 ${index === active ? 'opacity-100' : 'opacity-0'}`} />)}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,8,9,.96),rgba(8,8,9,.7)_45%,rgba(8,8,9,.15)),linear-gradient(0deg,#0c0c0d,transparent_45%)]" />
      <div className="shell flex flex-col justify-center py-16">
        <span className="eyebrow">{slide.eyebrow}</span>
        <h1 className="mt-5 mb-5 max-w-3xl text-[clamp(34px,4.2vw,58px)] leading-[1.12] font-bold tracking-[-.055em]">{slide.title}<br /><span className="text-brand">{slide.accent}</span></h1>
        <p className="max-w-xl text-sm leading-7 text-stone-300 md:text-base">{slide.description}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={active === 2 ? '/contact.html' : '/search.html'} className="button-primary"><Icon name={active === 2 ? 'arrow-right' : 'play'} className="text-xs" />{active === 2 ? 'Kết nối với chúng tôi' : 'Khám phá ngay'}</Link>
          <Link href="/policy-terms.html#premium" className="button-secondary">Khám phá Premium</Link>
        </div>
        <div className="mt-12 hidden items-center gap-7 text-xs text-muted sm:flex">
          <span><strong className="mr-2 text-lg text-white">{songs.length}</strong> ca khúc tuyển chọn</span><span className="h-6 w-px bg-white/20" /><span><strong className="mr-2 text-lg text-white">15</strong> sắc màu âm nhạc</span><span className="h-6 w-px bg-white/20" /><span>Không ngừng khám phá</span>
        </div>
      </div>
      <div className="absolute right-8 bottom-20 hidden text-right md:block"><strong className="text-sm">{slide.credit}</strong><p className="mt-1 text-xs text-stone-400">Nghệ sĩ nổi bật</p></div>
      <div className="absolute inset-x-0 bottom-8 flex justify-center gap-3" aria-label="Chọn nội dung">
        {site.slides.map((item, index) => <button key={item.image} type="button" onClick={() => setActive(index)} aria-label={`Slide ${index + 1}: ${item.title}`} aria-pressed={active === index} className="grid h-8 w-8 place-items-center"><span className={`h-2 rounded-full transition-all ${active === index ? 'w-6 bg-brand' : 'w-2 bg-white/40'}`} /></button>)}
      </div>
    </section>
    <section className="shell pt-12">
      <div className="mb-8 flex items-end justify-between gap-4"><div><p className="eyebrow">Đang thịnh hành</p><h2 className="section-title">Top Charts tuần này</h2></div><Link href="/search.html" className="text-link shrink-0 text-xs">Xem tất cả <Icon name="arrow-right" className="ml-2" /></Link></div>
      <TrackList songs={songs.slice(0, 5)} />
    </section>
    <section className="shell pt-12">
      <p className="eyebrow">Chọn mood của bạn</p><h2 className="section-title mb-8">Chuyên mục nổi bật</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">{site.categories.map(category => <Link key={category.title} href={`/search.html?q=${encodeURIComponent(category.query)}`} className="group relative flex min-h-44 items-end overflow-hidden rounded p-6 transition hover:-translate-y-1" style={{ background: `linear-gradient(135deg, ${category.colors.join(',')})` }}>
        <span aria-hidden="true" className="absolute -top-14 -right-14 h-52 w-52 rounded-full border border-white/15 shadow-[0_0_0_30px_#ffffff05,0_0_0_60px_#ffffff05]" />
        <div><h3 className="text-xl font-bold">{category.title}</h3><p className="mt-2 text-xs text-white/65">{category.description}</p></div><Icon name="arrow-right" className="absolute right-5 bottom-7 text-sm transition group-hover:translate-x-1" />
      </Link>)}</div>
    </section>
    <section className="shell my-14 grid overflow-hidden md:grid-cols-[1.1fr_.9fr]">
      <div className="relative min-h-64"><Image width={1200} height={800} className="absolute inset-0 h-full w-full object-cover" src="/images/news-1.jpg" alt="Nghệ sĩ trên sân khấu" loading="lazy" /><span className="absolute bottom-7 left-7 font-heading text-3xl leading-none font-extrabold tracking-tighter">SoundWave<br />Stories</span></div>
      <article className="flex flex-col items-start justify-center bg-[#f0ede8] px-7 py-9 text-[#171616] md:p-9"><span className="eyebrow">Câu chuyện âm nhạc</span><h2 className="section-title">Đằng sau mỗi giai điệu là một câu chuyện đáng nghe.</h2><p className="mt-6 mb-8 text-sm leading-7 text-stone-600">Gặp gỡ những nghệ sĩ đang định hình thế hệ âm nhạc Việt mới: chân thật, táo bạo và không ngừng thử nghiệm.</p><Link href="/detail.html" className="inline-flex items-center gap-3 rounded-full border border-black/30 px-6 py-3 text-sm font-bold hover:bg-black/5">Đọc câu chuyện <Icon name="arrow-right" /></Link></article>
    </section>
  </>;
}
