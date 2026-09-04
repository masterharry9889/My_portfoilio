'use client'

import React, { useState, useEffect } from 'react'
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
  const [mounted, setMounted] = useState(false)
  const [hasBeenInView, setHasBeenInView] = useState(false)

  const { ref, inView } = useInView({
    triggerOnce: true,
    rootMargin,
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (inView && !hasBeenInView) {
      setHasBeenInView(true)
    }
  }, [inView, hasBeenInView])

  return (
    <div ref={ref} style={{ width: '100%', height: '100%', minHeight, position: 'relative' }}>
      {mounted && hasBeenInView ? <React.Suspense fallback={fallback}>{children}</React.Suspense> : fallback}
    </div>
  )
}
