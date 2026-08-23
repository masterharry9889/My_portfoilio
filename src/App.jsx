import { useState, useCallback, useEffect } from 'react'
import Loader from './components/Loader'
import ChoiceScreen from './components/ChoiceScreen'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Contact from './components/Contact'
import AmbientBackground from './components/AmbientBackground'
import { useTheme } from './hooks/useTheme'
import './App.css'

const PHASE_LOADING  = 'loading'
const PHASE_CHOICE   = 'choice'
const PHASE_PROJECTS = 'projects'
const PHASE_PROFILE  = 'profile'

export default function App() {
  const [phase, setPhase]       = useState(PHASE_LOADING)
  const [flash, setFlash]       = useState(false)
  const [pageVisible, setPageVisible] = useState(false)
  
  const { theme, toggleTheme }  = useTheme()

  // Lock body scroll on loader / choice
  useEffect(() => {
    const locked = phase === PHASE_LOADING || phase === PHASE_CHOICE
    document.body.style.overflow = locked ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [phase])

  // Loader → choice
  const handleLoadComplete = useCallback(() => {
    setPhase(PHASE_CHOICE)
  }, [])

  // Choice → page  (immersive dark fade)
  const handleSelect = useCallback((dest) => {
    setFlash(true)
    setTimeout(() => {
      setPhase(dest === 'projects' ? PHASE_PROJECTS : PHASE_PROFILE)
      setPageVisible(false)
      setTimeout(() => {
        setFlash(false)
        setPageVisible(true)
        // Scroll to appropriate section based on choice
        const targetId = dest === 'projects' ? 'projects' : 'home'
        const el = document.getElementById(targetId)
        if (el) {
          el.scrollIntoView({ behavior: 'instant' })
        } else {
          window.scrollTo({ top: 0, behavior: 'instant' })
        }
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

  const isMainVisible = phase === PHASE_PROJECTS || phase === PHASE_PROFILE

  return (
    <>
      {/* ── Warp flash overlay ── */}
      <div className={`warp-flash ${flash ? 'warp-flash--active' : ''}`} />

      {/* ── Loader ── */}
      {phase === PHASE_LOADING && (
        <Loader onComplete={handleLoadComplete} />
      )}

      {/* ── Choice screen ── */}
      {phase === PHASE_CHOICE && (
        <ChoiceScreen onSelect={handleSelect} />
      )}

      {/* ── Main Scroll App ── */}
      {isMainVisible && (
        <div className={`page-wrapper ${pageVisible ? 'page-wrapper--visible' : ''}`}>
          <div className="app-container">
            <AmbientBackground theme={theme} />
            
            <div className="scroll-content">
              <Navbar theme={theme} toggleTheme={toggleTheme} onBack={handleBack} />
              <main>
                <Hero />
                <Projects />
                <About />
                <Contact />
              </main>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
