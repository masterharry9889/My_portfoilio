'use client'

import React, { useEffect } from 'react'

interface BestsellersBookShowcaseProps {
  onBack?: () => void
}

export default function BestsellersBookShowcase({ onBack }: BestsellersBookShowcaseProps) {
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === 'GO_BACK') {
        if (onBack) onBack()
      }
    }
    window.addEventListener('message', handleMessage)
    return () => window.removeEventListener('message', handleMessage)
  }, [onBack])

  return (
    <div className="bestsellers-wrapper" style={{ width: '100%', height: '100svh', overflow: 'hidden' }}>
      <iframe
        src={`/landing-pages/bestsellers-book-showcase.html?t=${Date.now()}`}
        title="Aniket Verma Portfolio Showcase"
        loading="lazy"
        style={{
          width: '100%',
          height: '100%',
          border: 'none',
          display: 'block',
          backgroundColor: '#29251d',
        }}
      />
    </div>
  )
}
