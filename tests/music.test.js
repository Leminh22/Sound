import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { filterSongs, normalize, playCount, songFromHash, setAudioTrack } from '../src/soundwave/lib/music.js';

const songs = JSON.parse(readFileSync('src/soundwave/data/songs.json', 'utf8'));
const profiles = JSON.parse(readFileSync('src/soundwave/data/profiles.json', 'utf8'));
const site = JSON.parse(readFileSync('src/soundwave/data/site.json', 'utf8'));

test('15 unique songs reference existing covers and audio', () => {
  assert.equal(songs.length, 15);
  assert.equal(new Set(songs.map(song => song.id)).size, songs.length);
  for (const song of songs) {
    assert.ok(song.title && song.artist && song.genre && song.year);
    assert.ok(existsSync(`public${song.cover}`), song.cover);
    assert.ok(existsSync(`public${song.audio}`), song.audio);
  }
});

test('all profile and album song references resolve', () => {
  for (const profile of Object.values(profiles)) {
    for (const id of profile.songIds) assert.ok(songs.some(song => song.id === id), id);
  }
});

test('search supports Vietnamese keywords without accents', () => {
  assert.equal(normalize('Đẹp nhất'), 'dep nhat');
  assert.equal(filterSongs(songs, { query: 'bong hoa dep nhat' })[0].title, 'Bông Hoa Đẹp Nhất');
  assert.ok(filterSongs(songs, { query: 'Taylor Swift' }).every(song => song.artist === 'Taylor Swift'));
  assert.equal(filterSongs(songs, { query: 'no matching track' }).length, 0);
});

test('filters combine and sorting does not mutate source', () => {
  const original = songs.map(song => song.id);
  const filtered = filterSongs(songs, { query: 'Taylor', genre: 'Pop', year: '2014' });
  assert.equal(filtered.length, 2);
  assert.ok(filtered.every(song => song.year === 2014 && song.genre === 'Pop'));
  const newest = filterSongs(songs, { sort: 'newest' });
  assert.ok(newest.every((song, i) => i === 0 || newest[i - 1].year >= song.year));
  assert.deepEqual(songs.map(song => song.id), original);
  assert.equal(playCount('1.6M'), 1600000);
  assert.equal(playCount('350k'), 350000);
});

test('legacy song hashes are case insensitive and malformed hashes are safe', () => {
  assert.equal(songFromHash(songs, '#Cruel-Summer').title, 'Cruel Summer');
  assert.equal(songFromHash(songs, '#cruel-summer').title, 'Cruel Summer');
  assert.equal(songFromHash(songs, '#%invalid'), undefined);
  assert.equal(songFromHash(songs, '#missing'), undefined);
});

test('every original page has a React route and static alias', () => {
  assert.equal(site.pages.length, 11);
  assert.equal(new Set(site.pages.map(page => page.legacy)).size, 11);
  for (const page of site.pages) {
    assert.ok(page.legacy.endsWith('.html'));
    assert.ok(page.path.startsWith('/'));
  }
});

test('selecting another track changes the audio source before playback', () => {
  const events = [];
  const audio = {
    src: songs[0].audio,
    getAttribute() { return this.src; },
    pause() { events.push('pause'); },
    load() { events.push(`load:${this.src}`); },
    play() { events.push(`play:${this.src}`); },
  };
  setAudioTrack(audio, songs[1]);
  audio.play();
  assert.equal(audio.src, songs[1].audio);
  assert.deepEqual(events, ['pause', `load:${songs[1].audio}`, `play:${songs[1].audio}`]);
});

test('selecting the current track does not reload or reset playback', () => {
  const audio = {
    getAttribute() { return songs[0].audio; },
    pause() { assert.fail('Current track must not be paused'); },
    load() { assert.fail('Current track must not be reloaded'); },
  };
  setAudioTrack(audio, songs[0]);
  assert.doesNotThrow(() => setAudioTrack(null, songs[0]));
});
