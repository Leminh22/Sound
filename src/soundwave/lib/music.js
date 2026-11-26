export function normalize(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().trim();
}

export function filterSongs(songs, { query = '', genre = '', year = '', sort = 'popular' } = {}) {
  const needle = normalize(query);
  const filtered = songs.filter(song =>
    normalize(`${song.title} ${song.artist} ${song.album} ${song.genre}`).includes(needle) &&
    (!genre || song.genre === genre) &&
    (!year || String(song.year) === String(year)),
  );
  return filtered.sort((a, b) => {
    if (sort === 'az') return a.title.localeCompare(b.title, 'vi');
    if (sort === 'newest') return b.year - a.year;
    return playCount(b.plays) - playCount(a.plays);
  });
}

export function playCount(label) {
  const value = label.toUpperCase().replace(/,/g, '.');
  const number = parseFloat(value) || 0;
  if (value.includes('B')) return number * 1e9;
  if (value.includes('M')) return number * 1e6;
  if (value.includes('K')) return number * 1e3;
  return number;
}

export function songFromHash(songs, hash) {
  let id;
  try { id = decodeURIComponent(hash.replace(/^#/, '')).toLowerCase(); }
  catch { return undefined; }
  return songs.find(song => song.id.toLowerCase() === id);
}

// Change source synchronously so play() stays inside the user's click gesture.
export function setAudioTrack(audio, song) {
  if (!audio || audio.getAttribute('src') === song.audio) return;
  audio.pause();
  audio.src = song.audio;
  audio.load();
}
