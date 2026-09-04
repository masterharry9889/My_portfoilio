'use client'

import React, { useState, useCallback, useEffect, Suspense } from 'react'
import dynamic from 'next/dynamic'
import SkeletonLoader from './SkeletonLoader'

const Loader = dynamic(() => import('./Loader'), {
  ssr: false,
})

const ChoiceScreen = dynamic(() => import('./ChoiceScreen'), {
  ssr: false,
  loading: () => <SkeletonLoader text="INITIALIZING DESTINATIONS..." />,
})

const ShelfLandingPage = dynamic(() => import('./ShelfLandingPage'), {
  ssr: false,
  loading: () => <SkeletonLoader text="LOADING PROJECTS SHELF..." />,
})

const ProfilePage = dynamic(() => import('./ProfilePage'), {
  ssr: false,
  loading: () => <SkeletonLoader text="LOADING PROFILE SHOWCASE..." />,
})

const PHASE_LOADING = 'loading'
const PHASE_CHOICE = 'choice'
const PHASE_PROJECTS = 'projects'
const PHASE_PROFILE = 'profile'

type Phase = typeof PHASE_LOADING | typeof PHASE_CHOICE | typeof PHASE_PROJECTS | typeof PHASE_PROFILE

export default function PortfolioApp() {
  const [phase, setPhase] = useState<Phase>(PHASE_LOADING)
  const [flash, setFlash] = useState<boolean>(false)
  const [pageVisible, setPageVisible] = useState<boolean>(false)

  useEffect(() => {
    const locked = phase === PHASE_LOADING || phase === PHASE_CHOICE
    document.body.style.overflow = locked ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [phase])

  const handleLoadComplete = useCallback(() => {
    setPhase(PHASE_CHOICE)
  }, [])

  const handleSelect = useCallback((dest: 'projects' | 'profile') => {
    setFlash(true)
    setTimeout(() => {
      setPhase(dest === 'projects' ? PHASE_PROJECTS : PHASE_PROFILE)
      setPageVisible(false)
      setTimeout(() => {
        setFlash(false)
        setPageVisible(true)
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
      }, 150)
    }, 450)
  }, [])

  const handleBack = useCallback(() => {
    setFlash(true)
    setTimeout(() => {
      setPhase(PHASE_CHOICE)
      setPageVisible(false)
      setTimeout(() => setFlash(false), 200)
    }, 450)
  }, [])

  return (
    <>
      <div className={`warp-flash ${flash ? 'warp-flash--active' : ''}`} />

      {phase === PHASE_LOADING && <Loader onComplete={handleLoadComplete} />}

      {phase === PHASE_CHOICE && (
        <Suspense fallback={<SkeletonLoader text="INITIALIZING DESTINATIONS..." />}>
          <ChoiceScreen onSelect={handleSelect} />
        </Suspense>
      )}

      {phase === PHASE_PROJECTS && (
        <div className={`page-wrapper ${pageVisible ? 'page-wrapper--visible' : ''}`}>
          <Suspense fallback={<SkeletonLoader text="LOADING PROJECTS SHELF..." />}>
            <ShelfLandingPage onBack={handleBack} />
          </Suspense>
        </div>
      )}

      {phase === PHASE_PROFILE && (
        <div className={`page-wrapper ${pageVisible ? 'page-wrapper--visible' : ''}`}>
          <Suspense fallback={<SkeletonLoader text="LOADING PROFILE SHOWCASE..." />}>
            <ProfilePage onBack={handleBack} />
          </Suspense>
        </div>
      )}
    </>
  )
}
