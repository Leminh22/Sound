import Link from 'next/link'

export default function NotFound() {
  return <section className="shell page-spacing text-center">
    <p className="eyebrow">Lỗi 404</p>
    <h1 className="page-title">Lạc nhịp một chút.</h1>
    <p className="mb-8 text-sm text-muted">Trang bạn tìm không tồn tại. Cùng trở lại với âm nhạc nhé.</p>
    <Link className="button-primary" href="/">Về trang chủ</Link>
  </section>
}
