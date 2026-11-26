'use client';

import Image from 'next/image';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useTrackHash } from '../lib/use-track-hash';
import songs from '../data/songs.json';
import profiles from '../data/profiles.json';
import { songFromHash } from '../lib/music';
import { TrackList } from '../components/TrackList';
import { usePlayer } from '../components/PlayerContext';
import { Icon } from '../components/Icon';

function PlayButton({ song, children = 'Nghe ngay' }) {
  const { playSong, currentSong, isPlaying, toggle } = usePlayer();
  const active = currentSong.id === song.id && isPlaying;
  return <button type="button" className="button-primary" onClick={() => active ? toggle() : playSong(song)}><Icon name={active ? 'pause' : 'play'} className="text-xs" />{active ? 'Tạm dừng' : children}</button>;
}

export function Profile({ type }) {
  const profile = profiles[type];
  const list = profile.songIds.map(id => songs.find(song => song.id === id)).filter(Boolean);
  const [following, setFollowing] = useState(false);
  return <>
    <section className="relative isolate overflow-hidden border-b border-white/10">
      <Image width={1200} height={800} src={profile.image} alt="" className="absolute inset-0 -z-20 h-full w-full scale-125 object-cover opacity-30 blur-3xl" /><div className="absolute inset-0 -z-10 bg-canvas/50" />
      <div className="shell page-spacing grid items-center gap-7 text-center md:grid-cols-[180px_minmax(0,1fr)] md:gap-10 md:text-left 2xl:grid-cols-[220px_minmax(0,1fr)]">
        <Image width={1200} height={800} src={profile.image} alt={profile.name} className="mx-auto aspect-square w-40 rounded-full object-cover shadow-2xl md:w-full" />
        <div><p className="eyebrow">{profile.eyebrow}</p><h1 className="page-title">{profile.name}</h1><p className="max-w-2xl text-sm leading-7 text-stone-400">{profile.description}</p>
          {profile.awards && <ul className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">{profile.awards.map(award => <li key={award} className="rounded-full border border-white/20 px-4 py-2 text-xs text-stone-300">{award}</li>)}</ul>}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4 md:justify-start"><span className="text-xs text-muted"><strong className="text-base text-white">{list.length}</strong> ca khúc trên SoundWave</span><PlayButton song={list[0]} />{type === 'artist' && <button type="button" aria-pressed={following} className="button-secondary" onClick={() => setFollowing(!following)}>{following && <Icon name="check" />}{following ? 'Đang theo dõi' : 'Theo dõi'}</button>}</div>
        </div>
      </div>
    </section>
    <section className="shell section-spacing"><p className="eyebrow">{type === 'artist' ? 'Danh sách ca khúc' : 'Gia tài sáng tác'}</p><h2 className="section-title mb-6">{type === 'artist' ? 'Ca khúc nổi bật' : 'Những tác phẩm được yêu thích'}</h2><TrackList songs={list} /></section>
  </>;
}

export function Album() {
  const album = profiles.album;
  const list = album.songIds.map(id => songs.find(song => song.id === id)).filter(Boolean);
  return <>
    <section className="bg-[radial-gradient(ellipse_at_70%_10%,#203045,transparent_65%)]">
      <div className="shell page-spacing grid items-center gap-7 md:grid-cols-[220px_minmax(0,1fr)] md:gap-10 2xl:grid-cols-[260px_minmax(0,1fr)]">
        <Image width={1200} height={800} src={album.image} alt={`Bìa ${album.name}`} className="aspect-square w-full max-w-60 object-cover shadow-2xl md:max-w-none" />
        <div><p className="eyebrow">{album.eyebrow}</p><h1 className="page-title">{album.name}</h1><Link href="/artist-songs.html" className="text-lg font-semibold hover:text-brand">{album.artist}</Link><p className="mt-4 max-w-xl text-sm leading-7 text-muted">{album.description}</p><p className="mt-5 mb-7 text-xs text-stone-400">{list.length} bài hát · Phát hành {album.releaseDate}</p><PlayButton song={list[0]}>Phát album</PlayButton></div>
      </div>
    </section>
    <section className="shell section-spacing"><p className="eyebrow">Tracklist</p><h2 className="section-title mb-6">Trong album này</h2><TrackList songs={list} /></section>
  </>;
}

export function Song() {
  const hash = useTrackHash();
  const song = hash ? songFromHash(songs, hash) : songs[0];
  if (!song) return <div className="shell py-20"><h1 className="page-title">Không tìm thấy bài hát.</h1><Link className="button-primary" href="/search.html">Khám phá thư viện</Link></div>;
  const related = songs.filter(item => item.id !== song.id).slice(0, 5);
  return <>
    <section className="relative isolate overflow-hidden">
      <Image width={1200} height={800} src={song.cover} alt="" className="absolute inset-0 -z-20 h-full w-full scale-125 object-cover opacity-25 blur-3xl" /><div className="absolute inset-0 -z-10 bg-canvas/50" />
      <div className="shell page-spacing grid items-center gap-7 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10 2xl:grid-cols-[240px_minmax(0,1fr)]">
        <Image width={1200} height={800} src={song.cover} alt={`Bìa ${song.title}`} className="aspect-square w-full max-w-60 object-cover shadow-2xl md:max-w-none" />
        <div><p className="eyebrow">{song.genre} · {song.year}</p><h1 className="page-title">{song.title}</h1><p className="text-lg font-semibold">{song.artist}</p><p className="mt-3 text-sm text-muted">{song.album} · {song.duration}</p><div className="mt-8 flex flex-wrap gap-3"><PlayButton song={song}>Nghe bài hát</PlayButton><Link className="button-secondary" href={`/player.html?track=${song.id}`}>Mở trình phát</Link></div></div>
      </div>
    </section>
    <div className="shell section-spacing grid gap-10 lg:grid-cols-[1fr_.85fr] lg:gap-14">
      <article><p className="eyebrow">Lời bài hát</p><h2 className="section-title mb-8">{song.title}</h2>{song.lyrics ? <p className="whitespace-pre-line font-heading text-sm leading-8 text-stone-300">{song.lyrics}</p> : <div className="border-l-2 border-brand bg-surface p-6"><p className="text-sm leading-7 text-muted">Lời bài hát này chưa có trong dữ liệu hiện tại. Bạn vẫn có thể nghe đầy đủ ca khúc bằng trình phát.</p></div>}<p className="mt-8 text-xs text-muted">Lời bài hát thuộc về tác giả và đơn vị phát hành.</p></article>
      <aside><h2 className="mb-7 text-xl font-bold">Có thể bạn sẽ thích</h2><TrackList songs={related} compact /></aside>
    </div>
  </>;
}

export function Player() {
  const hash = useTrackHash();
  const { currentSong: selected, selectSong } = usePlayer();
  useEffect(() => {
    const linkedSong = songFromHash(songs, hash);
    if (linkedSong) selectSong(linkedSong);
  }, [hash, selectSong]);
  return <div className="shell page-spacing">
    <header className="mb-8"><p className="eyebrow">Trình phát SoundWave</p><h1 className="page-title">Nghe nhạc <span className="text-brand">ngay.</span></h1><p className="text-sm leading-7 text-muted">Nhấn tên bài, ảnh bìa hoặc nút phát để nghe. Bạn cũng có thể chọn bài ngay trên thanh nhạc phía dưới.</p></header>
    <section aria-label="Ca khúc đã chọn" className="mb-8 flex flex-wrap items-center gap-5 rounded-lg border border-white/10 bg-surface p-4 md:p-5">
      <Image width={1200} height={800} src={selected.cover} alt={`Bìa ${selected.title}`} className="h-20 w-20 rounded object-cover md:h-24 md:w-24" />
      <div className="min-w-0 flex-1"><p className="eyebrow">Dành cho khoảnh khắc này</p><h2 className="mt-3 text-2xl font-bold">{selected.title}</h2><p className="mt-2 text-sm text-muted">{selected.artist}</p><Link href={`/song-detail.html?track=${selected.id}`} className="mt-3 inline-block text-xs text-brand hover:underline">Lời bài hát <Icon name="arrow-right" className="ml-2" /></Link></div><PlayButton song={selected} />
    </section>
    <p className="eyebrow">Thư viện của SoundWave</p><h2 className="section-title mb-8">Tất cả {songs.length} ca khúc</h2><TrackList songs={songs} />
  </div>;
}
