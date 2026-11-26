import { Suspense } from 'react'
import { notFound } from 'next/navigation'
import site from '@/soundwave/data/site.json'
import { Home } from '@/soundwave/pages/Home'
import { Search } from '@/soundwave/pages/Search'
import { Profile, Album, Song, Player } from '@/soundwave/pages/Music'
import { About, Article, Contact, Policy } from '@/soundwave/pages/Information'

export const dynamicParams = false
export function generateStaticParams() {
  return site.pages.flatMap(page => [page.legacy.slice(1), ...(page.path === '/' ? [] : [page.path.slice(1)])]).map(page => ({ page }))
}
function lookup(value: string) {
  return site.pages.find(page => page.path === `/${value}` || page.legacy === `/${value}`)
}
export async function generateMetadata({ params }: { params: Promise<{ page: string }> }) {
  const page = lookup((await params).page)
  return { title: `${page?.label ?? 'Không tìm thấy trang'} | SoundWave` }
}
export default async function AppPage({ params }: { params: Promise<{ page: string }> }) {
  const page = lookup((await params).page)
  if (!page) notFound()
  const components = {
    home: <Home />, search: <Search />, artist: <Profile type="artist" />, composer: <Profile type="composer" />,
    album: <Album />, article: <Article />, about: <About />, contact: <Contact />, player: <Player />, song: <Song />, policy: <Policy />,
  }
  return <Suspense fallback={<div className="shell page-spacing text-sm text-muted">Đang tải nội dung...</div>}>{components[page.key as keyof typeof components]}</Suspense>
}
