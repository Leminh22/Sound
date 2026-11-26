import 'server-only'
import { cookies } from 'next/headers'
import { createPayloadRequest, logoutOperation, refreshOperation } from 'payload'
import { getPayloadClient } from './payload'

const APP_COOKIE = 'app-session'
const cookieOptions = {
  httpOnly: true,
  secure: Boolean(process.env.FIGMA) || process.env.NODE_ENV === 'production',
  sameSite: (process.env.FIGMA || process.env.NODE_ENV === 'production' ? 'none' : 'lax') as 'none' | 'lax',
  partitioned: Boolean(process.env.FIGMA) || process.env.NODE_ENV === 'production',
  path: '/',
}

export function createAppAuth(appUserCollection: 'users') {
  async function currentUser() {
    const token = (await cookies()).get(APP_COOKIE)?.value
    if (!token) return null
    const payload = await getPayloadClient()
    const isolatedHeaders = new Headers({ Authorization: `JWT ${token}` })
    const { user } = await payload.auth({ headers: isolatedHeaders })
    return user?.collection === appUserCollection ? user : null
  }

  async function login(email: string, password: string) {
    const payload = await getPayloadClient()
    const result = await payload.login({
      collection: appUserCollection,
      data: { email, password },
      overrideAccess: false,
    })
    if (!result.token || !result.user) throw new Error('Đăng nhập không thành công.')
    const maxAge = result.exp ? Math.max(0, result.exp - Math.floor(Date.now() / 1000)) : 60 * 60 * 24 * 7
    ;(await cookies()).set(APP_COOKIE, result.token, { ...cookieOptions, maxAge })
    return result.user
  }

  async function logout() {
    const user = await currentUser()
    if (user) {
      const payload = await getPayloadClient()
      const token = (await cookies()).get(APP_COOKIE)?.value
      const req = await createPayloadRequest({ payload, user, req: { headers: new Headers({ Authorization: `JWT ${token}` }) } })
      await logoutOperation({ collection: payload.collections[appUserCollection], req })
    }
    // This app cookie is independent of Payload Admin's cookie.
    ;(await cookies()).set(APP_COOKIE, '', { ...cookieOptions, maxAge: 0 })
  }

  async function refresh() {
    const user = await currentUser()
    if (!user) return null
    const payload = await getPayloadClient()
    const token = (await cookies()).get(APP_COOKIE)?.value
    const req = await createPayloadRequest({ payload, user, req: { headers: new Headers({ Authorization: `JWT ${token}` }) } })
    const result = await refreshOperation({ collection: payload.collections[appUserCollection], req })
    ;(await cookies()).set(APP_COOKIE, result.refreshedToken, { ...cookieOptions, maxAge: Math.max(0, result.exp - Math.floor(Date.now() / 1000)) })
    return user
  }

  return { currentUser, login, logout, refresh }
}

export const appAuth = createAppAuth('users')
