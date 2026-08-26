import React from "react"
import BestsellersBookShowcase from "./BestsellersBookShowcase"
import "./ProfilePage.css"

export default function ProfilePage({ onBack }) {
  return (
    <div className="profile-page" style={{ height: "100vh", overflow: "hidden" }}>
      <BestsellersBookShowcase onBack={onBack} />
    </div>
  )
}

