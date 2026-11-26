# SoundWave Music

Website nghe nhạc SoundWave xây dựng bằng Next.js, React, Tailwind CSS và
Payload. Dự án có hai cách chạy:

1. **Bản đầy đủ** chạy bằng Next.js trong Figma Make, bao gồm trang đăng nhập,
   đăng ký và Payload Admin.
2. **Bản tĩnh GitHub Pages** dành cho nghe nhạc, tìm kiếm và xem thư viện. Bản
   này không cần máy chủ.

## Yêu cầu

- Node.js `24.22.3` (được khai báo trong `.mise.toml`).
- npm (đi kèm Node.js); pnpm phiên bản 9, 10 hoặc 11 cũng dùng được trong Figma Make.
- GitHub repository nếu muốn tự động phát hành lên GitHub Pages.

## Chạy bản đầy đủ trong Figma Make

Mở/import repository này trong Figma Make. Môi trường Make khởi động máy chủ
phát triển và cung cấp cấu hình Payload/Figma cần thiết. Nếu chạy từ terminal
trong môi trường đã cài các biến môi trường nền tảng, dùng:

```sh
npm install
npm run dev
```

Máy chủ dùng biến `PORT` nếu có, mặc định là `3000`. Script Node trung gian
`scripts/run-next.mjs` giúp lệnh này hoạt động trên Windows PowerShell và các
shell khác. Trên Figma Make, mở **Preview** để xem site. Payload Admin nằm ở
`/admin`.

Các lệnh hữu ích khác:

```sh
pnpm test                 # chạy bộ kiểm thử hiện có
pnpm exec tsc --noEmit    # kiểm tra TypeScript
pnpm run build            # build bản Next.js/Payload
```

Payload/Figma cung cấp backend và secrets cho ứng dụng đầy đủ. Không tự tạo
secret giả hoặc đưa giá trị secret vào mã nguồn. Chạy build ngoài môi trường
Make có thể thất bại nếu thiếu các biến nền tảng này.

## Chạy và phát hành bản GitHub Pages

Bản Pages là site HTML/CSS/JavaScript tĩnh, không cần cài dependencies:

```sh
node scripts/build-pages.mjs
```

Lệnh tạo site trong `dist/github-pages/`. Do trình duyệt chặn tải JSON qua
`file://`, hãy xem bản local bằng một static web server, ví dụ nếu có Python 3:

```sh
python -m http.server 8000 --directory dist/github-pages
```

Sau đó mở `http://localhost:8000`.

Để tự động deploy:

1. Đưa repository lên GitHub và push code lên nhánh `main`.
2. Trong repository chọn **Settings → Pages → Build and deployment → Source**,
   sau đó chọn **GitHub Actions**.
3. Workflow `.github/workflows/deploy-pages.yml` sẽ build và phát hành trang
   sau mỗi lần push lên `main`. Có thể chạy thủ công trong tab **Actions**.

Bản Pages có trang chủ, tìm kiếm/lọc nhạc, thư viện và trình phát. Đăng nhập,
đăng ký, `/premium`, Payload Admin và API xác thực cần server; các tính năng đó
chỉ có ở bản đầy đủ. Dữ liệu bài hát nằm trong mã nguồn JSON. Ảnh và MP3 được
lấy từ `public/images/` và `public/music/`, rồi đóng gói cùng bản Pages.

## Tóm tắt cấu trúc dự án

| Đường dẫn | Nội dung |
| --- | --- |
| `src/app/(frontend)/` | Các trang Next.js dành cho khách truy cập: trang chủ, trang nội dung, đăng nhập, đăng ký và Premium. |
| `src/app/(payload)/` | Route Admin/API do Payload quản lý; không chỉnh sửa trực tiếp. |
| `src/soundwave/pages/` | Giao diện trang chủ, tìm kiếm, âm nhạc, thông tin và chính sách. |
| `src/soundwave/components/` | Layout, danh sách bài hát, trình phát dùng chung và icon. |
| `src/soundwave/data/` | Dữ liệu JSON cho bài hát, trang, hồ sơ, bài viết, giới thiệu và chính sách. |
| `src/soundwave/lib/` | Lọc/tìm bài hát, chọn bài theo URL và tiện ích phát nhạc. |
| `src/components/auth/` | Form đăng nhập/đăng ký, trạng thái tài khoản và menu tài khoản. |
| `src/collections/` | Định nghĩa Payload cho Admin, Users, Media, Folders và Tags. |
| `src/lib/` | Kết nối Payload, xử lý xác thực ứng dụng và tiện ích cấu hình Make. |
| `public/images/`, `public/music/` | Ảnh và tệp âm thanh tĩnh được website sử dụng. |
| `github-pages/` | Mã HTML/CSS/JavaScript của phiên bản GitHub Pages tĩnh. |
| `scripts/build-pages.mjs` | Đóng gói site Pages và kiểm tra dữ liệu/asset trước khi xuất bản. |
| `.github/workflows/deploy-pages.yml` | GitHub Actions build và deploy GitHub Pages. |
| `.figma/make/` | Script/cấu hình cài đặt, chạy và deploy trong Figma Make. |
| `docs/SOUNDWAVE.md` | Ghi chú về tính năng, dữ liệu và vòng đời route của bản Next.js. |
| `tests/` | Bộ kiểm thử Node.js hiện có. |
| `package.json` | Scripts, dependencies và yêu cầu phiên bản Node/pnpm. |
| `next.config.ts` | Cấu hình Next.js, Payload và image loader của Figma. |
| `figma-image-loader.ts` | Loader ảnh tùy chỉnh được Next.js dùng trong môi trường Make. |

## Các route chính của bản đầy đủ

- `/` — trang chủ.
- `/search.html` — tìm kiếm và lọc bài hát.
- `/artist-songs.html`, `/composer-songs.html`, `/album-songs.html` — nghệ sĩ,
  tác giả và album.
- `/player.html`, `/song-detail.html` — thư viện/trình phát và thông tin bài hát.
- `/about.html`, `/detail.html`, `/contact.html`, `/policy-terms.html` — thông
  tin và nội dung khác.
- `/login`, `/register`, `/premium` — tài khoản và gói dịch vụ (cần server).
- `/admin` — Payload Admin (cần backend Figma Make).

Xem thêm [tài liệu SoundWave](docs/SOUNDWAVE.md) và [hướng dẫn GitHub Pages](.github/workflows/deploy-pages.yml).
