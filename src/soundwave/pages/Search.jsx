'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import songs from '../data/songs.json';
import { filterSongs } from '../lib/music';
import { TrackList } from '../components/TrackList';
import { Icon } from '../components/Icon';

export function Search() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  function setParams(next) {
    const query = new URLSearchParams(next).toString();
    router.replace(`${pathname}${query ? `?${query}` : ''}`, { scroll: false });
  }
  const query = params.get('q') || '';
  const genre = params.get('genre') || '';
  const year = params.get('year') || '';
  const sort = params.get('sort') || 'popular';
  const results = filterSongs(songs, { query, genre, year, sort });
  const genres = [...new Set(songs.map(song => song.genre))].sort();
  const years = [...new Set(songs.map(song => song.year))].sort((a, b) => b - a);
  function update(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next);
  }
  return <div className="shell page-spacing">
    <header className="mb-8"><span className="eyebrow">Khám phá SoundWave</span><h1 className="page-title">Tìm âm thanh <span className="text-brand">của bạn.</span></h1><p className="text-sm text-muted">Những bài hát và nghệ sĩ đang chờ được khám phá.</p></header>
    <form role="search" className="mb-5 flex items-center gap-3 rounded border border-white/20 bg-surface p-3 pl-5 focus-within:border-brand" onSubmit={event => event.preventDefault()}>
      <Icon name="search" className="text-muted" /><input autoComplete="off" type="search" name="q" value={query} onChange={event => update('q', event.target.value)} placeholder="Tìm bài hát, nghệ sĩ, album..." aria-label="Từ khóa tìm kiếm" className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm outline-none md:text-base" /><button className="button-primary min-h-10 px-5" type="submit">Tìm</button>
    </form>
    <div className="mb-8 flex flex-wrap gap-3">
      <select aria-label="Thể loại" value={genre} onChange={event => update('genre', event.target.value)} className="input-field w-auto"><option value="">Tất cả thể loại</option>{genres.map(value => <option key={value}>{value}</option>)}</select>
      <select aria-label="Năm phát hành" value={year} onChange={event => update('year', event.target.value)} className="input-field w-auto"><option value="">Mọi năm</option>{years.map(value => <option key={value}>{value}</option>)}</select>
      <select aria-label="Sắp xếp" value={sort} onChange={event => update('sort', event.target.value)} className="input-field w-auto"><option value="popular">Nghe nhiều nhất</option><option value="newest">Mới nhất</option><option value="az">Tên A–Z</option></select>
      {(query || genre || year) && <button type="button" className="text-link px-2" onClick={() => setParams({})}>Xóa bộ lọc <Icon name="times" className="ml-1" /></button>}
    </div>
    <section aria-live="polite"><p className="eyebrow">Kết quả</p><h2 className="section-title mb-8">Tìm thấy {results.length} bài hát</h2>{results.length ? <TrackList songs={results} /> : <div className="rounded border border-dashed border-white/15 px-6 py-16 text-center"><Icon name="search" className="mb-4 text-2xl text-muted" /><p>Chưa tìm thấy bài hát phù hợp.</p><p className="mt-2 text-sm text-muted">Thử từ khóa khác hoặc xóa bộ lọc để khám phá thư viện.</p></div>}</section>
  </div>;
}
