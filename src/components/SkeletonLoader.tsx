'use client'

import React from 'react'
import './SkeletonLoader.css'

interface SkeletonLoaderProps {
  text?: string
}

export default function SkeletonLoader({ text = 'LOADING INTERFACE...' }: SkeletonLoaderProps) {
  return (
    <div className="skeleton-container" role="status" aria-label="Loading content">
      <div className="skeleton-orb" />
      <div className="skeleton-card">
        <div className="skeleton-spinner" />
        <div className="skeleton-title" />
        <div className="skeleton-text-line" />
        <div className="skeleton-status">{text}</div>
      </div>
    </div>
  )
}
