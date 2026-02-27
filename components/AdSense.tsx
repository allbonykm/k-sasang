'use client'

import { useEffect } from 'react'

interface AdSenseProps {
  slot?: string
  format?: 'auto' | 'fluid' | 'rectangle'
  responsive?: boolean
}

export default function AdSense({
  slot = 'default',
  format = 'auto',
  responsive = true
}: AdSenseProps) {

  useEffect(() => {
    try {
      // @ts-ignore
      if (window.adsbygoogle && process.env.NODE_ENV === 'production') {
        // @ts-ignore
        (window.adsbygoogle = window.adsbygoogle || []).push({})
      }
    } catch (error) {
      console.error('AdSense error:', error)
    }
  }, [])

  // 개발 환경에서는 플레이스홀더 표시
  if (process.env.NODE_ENV !== 'production') {
    return (
      <div className="p-8 bg-ink/5 text-center border border-ink/10 rounded">
        <p className="text-sm text-ink/40">Advertisement Placeholder</p>
        <p className="text-xs text-ink/30 mt-2">
          실제 광고는 배포 후 표시됩니다
        </p>
      </div>
    )
  }

  return (
    <ins
      className="adsbygoogle"
      style={{ display: 'block' }}
      data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_ID || 'ca-pub-4481147409207825'}
      data-ad-slot={slot}
      data-ad-format={format}
      data-full-width-responsive={responsive.toString()}
    />
  )
}
