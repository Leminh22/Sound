import { appAuth } from '@/lib/app-auth'
import { getPayloadClient } from '@/lib/payload'
import { validateAuthInput } from '@/lib/auth-input'

const noStore = { 'Cache-Control': 'private, no-store' }

export async function GET(_request: Request, context: { params: Promise<{ action: string }> }) {
  if ((await context.params).action !== 'session') return Response.json({ error: 'Không tìm thấy.' }, { status: 404 })
  try {
    const user = await appAuth.currentUser()
    return Response.json({ user: user ? { id: user.id, email: user.email, fullName: user.fullName } : null }, { headers: noStore })
  } catch {
    return Response.json({ user: null, error: 'Không thể kiểm tra phiên đăng nhập.' }, { status: 503, headers: noStore })
  }
}

export async function POST(request: Request, context: { params: Promise<{ action: string }> }) {
  const action = (await context.params).action
  if (!['login', 'register', 'logout'].includes(action)) return Response.json({ error: 'Không tìm thấy.' }, { status: 404 })
  const origin = request.headers.get('origin')
  const expectedOrigin = process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL).origin : null
  if (!origin || (origin !== expectedOrigin && request.headers.get('sec-fetch-site') !== 'same-origin')) {
    return Response.json({ errors: { form: 'Yêu cầu không được phép.' } }, { status: 403, headers: noStore })
  }
  if (action === 'logout') {
    await appAuth.logout()
    return Response.json({ success: true }, { headers: noStore })
  }
  if (!request.headers.get('content-type')?.includes('application/json')) return Response.json({ errors: { form: 'Yêu cầu phải là JSON.' } }, { status: 415 })
  let input: unknown
  try {
    const raw = await request.text()
    if (raw.length > 8192) throw new Error('Too large')
    input = JSON.parse(raw)
  } catch {
    return Response.json({ errors: { form: 'Dữ liệu không hợp lệ.' } }, { status: 400, headers: noStore })
  }
  const checked = validateAuthInput(input, action as 'login' | 'register')
  if (!checked.valid || !checked.data) return Response.json({ errors: checked.errors }, { status: 400, headers: noStore })
  const { email, password, fullName } = checked.data
  if (action === 'register') {
    try {
      const payload = await getPayloadClient()
      await payload.create({
        collection: 'users',
        overrideAccess: false,
        context: { appSignup: true },
        data: { email, password, fullName },
      })
    } catch {
      return Response.json({ errors: { form: 'Không thể tạo tài khoản. Email có thể đã được sử dụng; hãy thử đăng nhập hoặc dùng email khác.' } }, { status: 400, headers: noStore })
    }
  }
  try {
    const user = await appAuth.login(email, password)
    return Response.json({ success: true, user: { id: user.id, email: user.email, fullName: user.fullName } }, { headers: noStore })
  } catch {
    const message = action === 'register' ? 'Tài khoản đã được tạo. Vui lòng chuyển sang trang đăng nhập để tiếp tục.' : 'Email hoặc mật khẩu chưa đúng, hoặc tài khoản đang tạm khóa. Vui lòng thử lại sau.'
    return Response.json({ errors: { form: message } }, { status: 401, headers: noStore })
  }
}
