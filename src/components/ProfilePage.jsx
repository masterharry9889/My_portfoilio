import React from 'react'
import BestsellersBookShowcase from "./BestsellersBookShowcase"
import './ProfilePage.css'

export default function ProfilePage() {
  return (
    <div className="profile-page" style={{ height: '100vh', overflow: 'hidden' }}>
      {/* The 3D Book Showcase is now the entire Profile Page! */}
      <BestsellersBookShowcase />
    </div>
  )
}
