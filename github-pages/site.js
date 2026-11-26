const app = document.querySelector('#app')
const audio = document.querySelector('#audio')
let songs = []
let current = 0

const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
const asset = (path) => `.${path}`
const normalize = (value) => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase()
const songURL = (song, key) => song[key].startsWith('/') ? asset(song[key]) : song[key]

function trackRows(list) {
  if (!list.length) return '<p class="empty">Chưa tìm thấy bài hát. Hãy thử từ khóa khác.</p>'
  return `<div class="track-list">${list.map((song) => `<div class="track"><span class="muted">♫</span><img src="${esc(songURL(song, 'cover'))}" alt="Bìa ${esc(song.title)}" loading="lazy"><div class="meta"><strong>${esc(song.title)}</strong><span>${esc(song.artist)} · ${esc(song.album)}</span></div><span class="duration">${esc(song.duration)}</span><button data-play="${esc(song.id)}" aria-label="Phát ${esc(song.title)}">▶</button></div>`).join('')}</div>`
}

function home() {
  app.innerHTML = `<section class="hero"><div class="hero-copy"><span class="eyebrow">Âm nhạc không giới hạn</span><h1>Nghe điều bạn yêu.<br><span>Sống theo nhịp riêng.</span></h1><p>Khám phá âm thanh mới, kết nối với nghệ sĩ độc lập và để mỗi khoảnh khắc đều có nhạc nền của riêng bạn.</p><a class="button" href="#search">▶ Khám phá ngay</a></div></section><div class="wrap"><section class="section"><div class="section-head"><div><span class="eyebrow">Đang thịnh hành</span><h2>Top Charts tuần này</h2></div><a href="#search">Xem tất cả →</a></div>${trackRows(songs.slice(0, 8))}</section><section class="section"><span class="eyebrow">Thư viện SoundWave</span><h2>Khám phá album</h2><div class="grid">${[...new Set(songs.map((song) => song.album))].slice(0, 8).map((album) => { const song = songs.find((item) => item.album === album); return `<article class="card"><img src="${esc(songURL(song, 'cover'))}" alt="Bìa ${esc(album)}" loading="lazy"><h3>${esc(album)}</h3><p>${esc(song.artist)}</p><button data-play="${esc(song.id)}" aria-label="Phát album ${esc(album)}">▶</button></article>` }).join('')}</div></section></div>`
}

function search() {
  app.innerHTML = `<div class="wrap section"><span class="eyebrow">Khám phá SoundWave</span><h1>Tìm âm thanh của bạn.</h1><p class="muted">Những bài hát và nghệ sĩ đang chờ được khám phá.</p><div class="searchbar"><input id="query" type="search" placeholder="Tìm bài hát, nghệ sĩ, album…" aria-label="Từ khóa tìm kiếm"><select id="genre" aria-label="Thể loại"><option value="">Tất cả thể loại</option>${[...new Set(songs.map((song) => song.genre))].sort().map((genre) => `<option>${esc(genre)}</option>`).join('')}</select></div><p id="result-count" class="eyebrow"></p><div id="results"></div></div>`
  const update = () => {
    const query = normalize(document.querySelector('#query').value)
    const genre = document.querySelector('#genre').value
    const matches = songs.filter((song) => normalize(`${song.title} ${song.artist} ${song.album} ${song.genre}`).includes(query) && (!genre || song.genre === genre))
    document.querySelector('#result-count').textContent = `${matches.length} bài hát`
    document.querySelector('#results').innerHTML = trackRows(matches)
  }
  document.querySelector('#query').addEventListener('input', update)
  document.querySelector('#genre').addEventListener('change', update)
  update()
}

function playerPage() {
  app.innerHTML = `<div class="wrap section"><span class="eyebrow">Trình phát SoundWave</span><h1>Thư viện âm nhạc</h1><p class="muted">Chọn bài hát để phát. Nhạc sẽ tiếp tục khi bạn chuyển mục.</p>${trackRows(songs)}</div>`
}

function about() {
  app.innerHTML = `<div class="wrap section"><span class="eyebrow">SoundWave</span><h1>Âm nhạc cho mọi khoảnh khắc.</h1><div class="about-panel"><h2>Kết nối nghệ sĩ độc lập với những tâm hồn yêu âm nhạc.</h2><p class="muted">Khám phá các ca khúc, nghệ sĩ và giai điệu mới. Thư viện tĩnh này chạy trực tiếp trên GitHub Pages, không cần máy chủ.</p><a class="button" href="#search">Khám phá thư viện</a></div><div class="notice"><strong>Về tài khoản:</strong> Đăng nhập, đăng ký và Premium cá nhân cần máy chủ Payload; các chức năng đó chỉ khả dụng trên bản Next.js được triển khai cùng backend.</div></div>`
}

function render() {
  const page = location.hash.slice(1).split('?')[0] || 'home'
  if (page === 'search') search()
  else if (page === 'player') playerPage()
  else if (page === 'about') about()
  else home()
  app.focus({ preventScroll: true })
}

function play(id) {
  const index = songs.findIndex((song) => song.id === id)
  if (index < 0) return
  current = index
  const song = songs[current]
  document.querySelector('#now-cover').src = songURL(song, 'cover')
  document.querySelector('#now-title').textContent = song.title
  document.querySelector('#now-artist').textContent = song.artist
  audio.src = songURL(song, 'audio')
  audio.play().catch(() => { document.querySelector('#play-toggle').textContent = '▶' })
  document.querySelector('#play-toggle').textContent = 'Ⅱ'
}

document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-play]')
  if (button) play(button.dataset.play)
})
document.querySelector('#play-toggle').addEventListener('click', () => {
  if (!audio.src) return play(songs[current]?.id)
  if (audio.paused) audio.play().then(() => { document.querySelector('#play-toggle').textContent = 'Ⅱ' }).catch(() => {})
  else { audio.pause(); document.querySelector('#play-toggle').textContent = '▶' }
})
audio.addEventListener('ended', () => play(songs[(current + 1) % songs.length].id))
window.addEventListener('hashchange', render)

fetch('data/songs.json').then((response) => {
  if (!response.ok) throw new Error('Không tải được thư viện nhạc.')
  return response.json()
}).then((data) => {
  songs = data
  render()
}).catch(() => { app.innerHTML = '<p class="empty">Không tải được dữ liệu nhạc. Hãy tải lại trang sau ít phút.</p>' })
