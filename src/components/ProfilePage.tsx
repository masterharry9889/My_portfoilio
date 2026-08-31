'use client'

import React from 'react'
import BestsellersBookShowcase from './BestsellersBookShowcase'
import './ProfilePage.css'

interface ProfilePageProps {
  onBack?: () => void
}

export default function ProfilePage({ onBack }: ProfilePageProps) {
  return (
    <div className="profile-page" style={{ height: '100vh', overflow: 'hidden' }}>
      <BestsellersBookShowcase onBack={onBack} />
    </div>
  )
}
