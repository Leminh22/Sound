# SoundWave trên Next.js và Payload

## GitHub Pages

GitHub Pages chỉ chạy được bản tĩnh ở `github-pages/`; tài khoản, `/premium`,
Payload Admin và API cần máy chủ nên chỉ hoạt động trên bản Next.js/Payload.
Nhạc, tìm kiếm, hình ảnh và trình phát có sẵn trong bản Pages.

Workflow `.github/workflows/deploy-pages.yml` dựng và phát hành site sau khi có
push lên nhánh `main`. Trong GitHub, chọn **Settings → Pages → Build and
deployment → GitHub Actions**. Có thể dựng thư mục `dist/github-pages` bằng
`pnpm run build:pages` để xem nội dung sẽ được xuất bản.

Đưa thư mục dự án lên một GitHub repository rồi push lên `main`; workflow sẽ
đưa trang lên Pages. Tệp âm thanh và hình ảnh được đóng gói cùng site, nên cần
giữ các tệp trong `public/` khi cập nhật nội dung.

## Các phần đã giữ lại

- 11 trang nhạc/thông tin gốc, cả đường dẫn ngắn và `.html`.
- Giao diện React/Tailwind thu gọn cho laptop.
- Trình phát dùng chung, phát từng bài và giữ nhạc khi chuyển trang.
- Ảnh và 15 tệp MP3 gốc trong `public/`.
- Danh mục nhạc, hồ sơ, album và nội dung giới thiệu trong
  `src/soundwave/data/*.json`, theo yêu cầu dùng JSON trước đó.

Các JSON này là nội dung trong mã nguồn, không phải nội dung chỉnh sửa từ CMS.
Thay JSON cần một lần Publish mới để cập nhật bản sản xuất.

## Tài khoản và Premium

- `/login`: đăng nhập bằng email/mật khẩu.
- `/register`: đăng ký người nghe.
- Nút “Liên hệ tư vấn” chuyển tới `/login?plan=...`.
- Chuyển giữa hai trang xác thực vẫn giữ gói đã chọn.
- Sau khi xác thực, `/premium?plan=...` hiển thị thông tin gói.
- `/premium` kiểm tra phiên phía server và chuyển khách chưa đăng nhập về
  `/login`, không chỉ ẩn giao diện phía trình duyệt.
- Người nghe được lưu trong collection `users`. `admins` vẫn chỉ dành cho
  quản trị viên CMS; tài khoản công khai không được vào Admin.
- Payload xử lý mật khẩu, JWT, khóa đăng nhập và phiên. Cookie HTTP-only
  `app-session` tách biệt với cookie quản trị; đăng xuất ứng dụng chỉ kết thúc
  phiên ứng dụng.
- Dữ liệu tài khoản riêng tư không được liệt kê công khai. Chỉ bản thân chủ
  tài khoản hoặc quản trị viên được đọc hồ sơ.

Tài khoản mới có hiệu lực ngay, không cần Publish lại. Website chưa tích hợp
thanh toán, cấp quyền Premium, nghe offline, xác minh email hay khôi phục mật
khẩu qua email. Đăng ký không phát sinh phí; trang gói nêu rõ chưa kích hoạt.

## Bản đồ

Trang liên hệ dùng Google Maps nhúng theo địa chỉ
28 Nguyễn Văn Bình, Quận 1, TP.HCM, hỗ trợ kéo, thu phóng và mở chỉ đường.
Bản đồ được tải từ Google; không có API key riêng được lưu trong ứng dụng.

## Vòng đời các route

- `/`, `/login`, `/register`: trang công khai tĩnh.
- Các alias trong `src/soundwave/data/site.json` được tạo bằng
  `generateStaticParams` tại `(frontend)/[page]/page.tsx`: HTML tĩnh/SSG.
- `/premium`: trang cá nhân động, đọc phiên cho mỗi yêu cầu.
- `/api/app-auth/[action]`: đăng ký, đăng nhập, đăng xuất và kiểm tra phiên,
  trả phản hồi `private, no-store`.
- `/admin` và API Payload: giữ nguyên phần nền tảng quản lý.

## Kiểm tra

```sh
pnpm test
pnpm exec tsc --noEmit
figma make verify-deploy
```

Giữ nguyên `.figma/make/*`, `buildFigmaConfig` và loader ảnh của template.
Không đưa cấu hình Vite hoặc lockfile npm cũ trở lại dự án.

Kiểm tra tích hợp đã tạo hai tài khoản có tên `Kiểm thử SoundWave` với email
thuộc miền dành cho kiểm thử `example.test`; đây không phải tài khoản khách
hàng. Không có mật khẩu hoặc token kiểm thử nào được lưu trong mã nguồn.
