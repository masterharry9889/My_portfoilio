import { useState, useEffect } from 'react'
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { FaMoon, FaSun, FaArrowLeft } from 'react-icons/fa'
import './Navbar.css'

export default function Navbar({ theme, toggleTheme, onBack }) {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious()
    if (latest > previous && latest > 150) {
      setHidden(true)
    } else {
      setHidden(false)
    }
  })

  return (
    <motion.nav 
      className="glass-dock persistent-nav"
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: "-150%", opacity: 0 }
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
    >
      <button className="nav-back" onClick={onBack} aria-label="Back">
        <FaArrowLeft size={16} />
      </button>

      <div className="nav-logo">
        <span className="bracket">&lt;</span>AV<span className="bracket">/&gt;</span>
      </div>
      
      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#projects">Projects</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>

      <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle Theme">
        {theme === 'dark' ? <FaSun size={18} /> : <FaMoon size={18} />}
      </button>
    </motion.nav>
  )
}
