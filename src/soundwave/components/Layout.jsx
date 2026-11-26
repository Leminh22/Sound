'use client';

import Image from 'next/image';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AccountMenu } from '@/components/auth/AccountMenu';
import site from '../data/site.json';
import songs from '../data/songs.json';
import { Icon } from './Icon';
import { PlayerProvider, usePlayer } from './PlayerContext';

export function Logo() {
  return <Link href="/" aria-label="SoundWave - Trang chủ" className="inline-flex shrink-0 items-center gap-2.5 font-heading text-xl font-extrabold tracking-tight">
    <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center gap-0.5 rounded-full bg-brand">{[9, 14, 20, 12, 17].map((height, i) => <span key={i} className="w-0.5 rounded bg-white" style={{ height }} />)}</span>
    <span>Sound<span className="text-brand">Wave</span></span>
  </Link>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);
  return <header className="sticky top-0 z-40 border-b border-white/10 bg-canvas/95 backdrop-blur-xl">
    <div className="mx-auto flex min-h-16 max-w-[1240px] items-center justify-between gap-4 px-4 md:px-6">
      <Logo />
      <nav id="main-navigation" aria-label="Điều hướng chính" className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col border-b border-white/10 bg-canvas px-6 py-4 lg:static lg:flex lg:flex-row lg:border-0 lg:p-0`}>
        {site.pages.slice(0, 8).map(page => {
          const active = pathname === page.path || pathname === page.legacy;
          return <Link key={page.key} href={page.legacy} onClick={() => setOpen(false)} className={`border-b-2 px-2 py-3 text-sm transition lg:py-[21px] lg:text-xs ${active ? 'border-brand text-white' : 'border-transparent text-muted hover:text-white'}`} aria-current={active ? 'page' : undefined}>{page.label}</Link>;
        })}
      </nav>
      <div className="flex items-center gap-3">
        <AccountMenu />
        <Link className="button-primary min-h-9 px-4 text-xs" href="/policy-terms.html#premium">Premium</Link>
        <button type="button" onClick={() => setOpen(!open)} aria-label={open ? 'Đóng menu' : 'Mở menu'} aria-controls="main-navigation" aria-expanded={open} className="grid h-10 w-10 place-items-center rounded border border-white/15 lg:hidden"><Icon name={open ? 'times' : 'bars'} /></button>
      </div>
    </div>
  </header>;
}

function Footer() {
  const groups = [
    { name: 'Khám phá', links: [['Top Charts', '/search.html'], ['Nghệ sĩ', '/artist-songs.html'], ['Tác giả', '/composer-songs.html'], ['Album mới', '/album-songs.html']] },
    { name: 'SoundWave', links: [['Về chúng tôi', '/about.html'], ['Tin nhạc', '/detail.html'], ['Liên hệ', '/contact.html'], ['Dành cho nghệ sĩ', '/contact.html']] },
    { name: 'Pháp lý', links: [['Điều khoản', '/policy-terms.html#terms'], ['Quyền riêng tư', '/policy-terms.html#privacy'], ['Bản quyền', '/policy-terms.html#dmca'], ['Premium', '/policy-terms.html#premium']] },
  ];
  return <footer className="border-t border-white/10 bg-[#090909] pb-44 md:pb-20">
    <div className="shell grid grid-cols-2 gap-8 py-10 md:grid-cols-[2fr_1fr_1fr_1fr]">
      <div className="col-span-2 md:col-span-1"><Logo /><p className="mt-5 text-xs leading-7 text-muted">Âm nhạc cho mọi khoảnh khắc.<br />Kết nối bằng những thanh âm.</p></div>
      {groups.map(group => <nav key={group.name} aria-label={group.name}><h2 className="mb-5 text-xs font-bold uppercase tracking-widest">{group.name}</h2><ul className="space-y-3">{group.links.map(([label, to]) => <li key={label}><Link className="text-link text-xs" href={to}>{label}</Link></li>)}</ul></nav>)}
    </div>
    <div className="shell flex flex-wrap justify-between gap-3 border-t border-white/10 py-6 text-[11px] text-muted"><span>© 2026 SoundWave. Made for music lovers.</span><span>Tiếng Việt · VN</span></div>
  </footer>;
}

function PlayerBar() {
  const { currentSong, isPlaying, attachAudio, playSong, toggle, skip, onPlay, onPause, onError, error } = usePlayer();
  return <section aria-label="Trình phát nhạc" className="fixed inset-x-0 bottom-0 z-50 border-t border-white/15 bg-[#141415]/95 px-4 py-2.5 backdrop-blur-xl">
    <div className="mx-auto grid max-w-[1240px] grid-cols-[1fr_auto] items-center gap-2.5 md:grid-cols-[minmax(140px,1fr)_auto_minmax(200px,1.2fr)_minmax(130px,.7fr)] md:gap-4">
      <Link href={`/song-detail.html?track=${currentSong.id}`} className="flex min-w-0 items-center gap-3">
        <Image width={1200} height={800} src={currentSong.cover} alt={`Bìa ${currentSong.title}`} className="h-10 w-10 rounded object-cover" />
        <span className="min-w-0"><strong className="block truncate text-xs">{currentSong.title}</strong><span className="mt-1 block truncate text-[11px] text-muted">{currentSong.artist}</span></span>
      </Link>
      <div className="flex items-center gap-4">
        <button type="button" onClick={() => skip(-1)} aria-label="Bài trước" className="hidden text-muted hover:text-white sm:block"><Icon name="step-backward" /></button>
        <button type="button" onClick={toggle} aria-label={isPlaying ? 'Tạm dừng' : 'Phát nhạc'} className="grid h-9 w-9 place-items-center rounded-full bg-brand text-xs text-white"><Icon name={isPlaying ? 'pause' : 'play'} /></button>
        <button type="button" onClick={() => skip(1)} aria-label="Bài tiếp theo" className="hidden text-muted hover:text-white sm:block"><Icon name="step-forward" /></button>
      </div>
      <audio ref={attachAudio} controls preload="none" aria-label={`Phát ${currentSong.title}`} onPlay={onPlay} onPause={onPause} onError={onError} onEnded={() => skip(1)} className="col-span-2 h-8 w-full md:col-span-1" />
      <div className="col-span-2 flex min-w-0 items-center gap-2 md:col-span-1">
        <Icon name="list-ul" className="text-xs text-muted" />
        <select aria-label="Chọn bài hát trên thanh trình phát" value={currentSong.id} onChange={event => {
          const song = songs.find(song => song.id === event.target.value);
          if (song) playSong(song);
        }} className="min-w-0 flex-1 rounded border border-white/15 bg-surface px-2 py-1.5 text-[11px] text-stone-300">
          {songs.map(song => <option key={song.id} value={song.id}>{song.title} — {song.artist}</option>)}
        </select>
        <Link href="/player.html" aria-label="Mở thư viện nhạc" title="Mở thư viện nhạc" className="text-link p-1 text-xs"><Icon name="expand-alt" /></Link>
      </div>
    </div>
    {error && <p role="alert" className="mt-2 text-center text-xs text-orange-300">{error}</p>}
  </section>;
}

export function SiteLayout({ children }) {
  return <PlayerProvider><a href="#main-content" className="sr-only fixed top-2 left-2 z-[60] rounded bg-brand p-3 text-white focus:not-sr-only">Đến nội dung chính</a><Header /><main id="main-content" className="min-h-[70vh]">{children}</main><Footer /><PlayerBar /></PlayerProvider>;
}
