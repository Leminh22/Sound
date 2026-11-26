export const planNames = ['Free', 'Premium', 'Family'] as const

export function premiumDestination(value: unknown) {
  const plan = typeof value === 'string' && (planNames as readonly string[]).includes(value) ? value : 'Premium'
  return `/premium?plan=${encodeURIComponent(plan)}`
}

export function validateAuthInput(input: unknown, mode: 'login' | 'register') {
  const errors: Record<string, string> = {}
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { valid: false as const, errors: { form: 'Thông tin không hợp lệ.' } }
  }
  const data = input as Record<string, unknown>
  const allowed = mode === 'register' ? ['email', 'password', 'fullName', 'confirmPassword', 'acceptedTerms'] : ['email', 'password']
  if (Object.keys(data).some(key => !allowed.includes(key))) errors.form = 'Dữ liệu gửi lên không hợp lệ.'
  const email = typeof data.email === 'string' ? data.email.trim().toLowerCase() : ''
  const password = typeof data.password === 'string' ? data.password : ''
  const fullName = typeof data.fullName === 'string' ? data.fullName.trim() : ''
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) errors.email = 'Vui lòng nhập email hợp lệ.'
  if (password.length < (mode === 'register' ? 8 : 1) || password.length > 128) errors.password = mode === 'register' ? 'Mật khẩu cần từ 8 đến 128 ký tự.' : 'Vui lòng nhập mật khẩu.'
  if (mode === 'register') {
    if (fullName.length < 2 || fullName.length > 80) errors.fullName = 'Họ tên cần từ 2 đến 80 ký tự.'
    if (data.confirmPassword !== password) errors.confirmPassword = 'Mật khẩu xác nhận chưa trùng khớp.'
    if (data.acceptedTerms !== true) errors.acceptedTerms = 'Bạn cần đồng ý với điều khoản sử dụng.'
  }
  return { valid: Object.keys(errors).length === 0, errors, data: { email, password, fullName } }
}
