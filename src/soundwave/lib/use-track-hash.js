'use client'

import { useEffect, useState } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'

export function useTrackHash() {
  const pathname = usePathname()
  const params = useSearchParams()
  const [legacyHash, setLegacyHash] = useState('')
  useEffect(() => {
    const update = () => setLegacyHash(window.location.hash)
    update()
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [pathname])
  return params.get('track') ? `#${params.get('track')}` : legacyHash
}
