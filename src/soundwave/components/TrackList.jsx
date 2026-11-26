'use client';

import Image from 'next/image';

import Link from 'next/link';
import { usePlayer } from './PlayerContext';
import { Icon } from './Icon';

export function TrackList({ songs, compact = false }) {
  const { currentSong, isPlaying, playSong, toggle } = usePlayer();
  return <ol className="divide-y divide-white/10 border-t border-white/10">
    {songs.map((song, index) => {
      const selected = currentSong.id === song.id;
      const active = selected && isPlaying;
      return <li key={song.id} id={song.id} aria-current={selected ? 'true' : undefined} className={`group grid min-h-16 grid-cols-[40px_minmax(0,1fr)_32px] items-center gap-3 rounded-sm px-2 py-2 transition ${selected ? 'bg-brand/[.07]' : 'hover:bg-white/[.035]'} ${compact ? '' : 'md:grid-cols-[24px_40px_minmax(0,1fr)_90px_72px_40px_32px]'}`}>
        {!compact && <span className="hidden text-center text-xs text-muted md:block">{String(index + 1).padStart(2, '0')}</span>}
        <button type="button" className="relative aspect-square overflow-hidden rounded bg-white/5" aria-label={`${active ? 'Tạm dừng' : 'Phát'} ${song.title}`} onClick={() => active ? toggle() : playSong(song)}>
          <Image width={1200} height={800} className="h-full w-full object-cover" src={song.cover} alt={`Bìa ${song.title}`} loading="lazy" />
          <span className={`absolute inset-0 grid place-items-center bg-black/60 transition ${active ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100'}`}><Icon name={active ? 'pause' : 'play'} /></span>
        </button>
        <div className="min-w-0">
          <button type="button" title={`${active ? 'Tạm dừng' : 'Phát'} ${song.title}`} aria-label={`${active ? 'Tạm dừng' : 'Phát'} ${song.title}`} onClick={() => active ? toggle() : playSong(song)} className={`block w-full truncate text-left text-[13px] font-semibold hover:text-brand ${selected ? 'text-brand' : ''}`}>{song.title}</button>
          <div className="mt-1 flex min-w-0 items-center gap-2 text-[11px] text-muted"><span className="truncate">{song.artist}</span><Link href={`/song-detail.html?track=${song.id}`} aria-label={`Thông tin và lời bài hát ${song.title}`} title="Thông tin và lời bài hát" className="shrink-0 px-1 hover:text-brand"><Icon name="info-circle" /></Link></div>
        </div>
        {!compact && <>
          <span className="hidden text-xs text-muted md:block">{song.genre}</span>
          <span className="hidden text-xs text-muted md:block"><Icon name="headphones" className="mr-1.5" />{song.plays}</span>
          <span className="hidden text-xs text-muted md:block">{song.duration}</span>
        </>}
        <button type="button" className={`h-8 w-8 rounded-full text-xs transition hover:bg-brand hover:text-white ${active ? 'text-brand' : 'text-muted'}`} aria-label={`${active ? 'Tạm dừng' : 'Phát'} ${song.title}`} onClick={() => active ? toggle() : playSong(song)}><Icon name={active ? 'pause' : 'play'} /></button>
      </li>;
    })}
  </ol>;
}
