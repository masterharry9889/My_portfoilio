'use client'

import React, { useState } from 'react'
import { useInView } from 'react-intersection-observer'

interface LazyCanvasProps {
  children: React.ReactNode
  fallback?: React.ReactNode
  minHeight?: string
  rootMargin?: string
}

export default function LazyCanvas({
  children,
  fallback = null,
  minHeight = '300px',
  rootMargin = '200px 0px',
}: LazyCanvasProps) {
  const [hasBeenInView, setHasBeenInView] = useState(false)
  const { ref, inView } = useInView({
    triggerOnce: true,
    rootMargin,
  })

  if (inView && !hasBeenInView) {
    setHasBeenInView(true)
  }

  return (
    <div ref={ref} style={{ width: '100%', height: '100%', minHeight, position: 'relative' }}>
      {hasBeenInView ? <React.Suspense fallback={fallback}>{children}</React.Suspense> : fallback}
    </div>
  )
}
