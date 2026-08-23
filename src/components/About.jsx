import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sphere, MeshDistortMaterial } from '@react-three/drei'
import { profile } from '../data/profile'
import AnimatedImageStack from './AnimatedImageStack'
import img2 from './image/download-Photoroom.png'
import img4 from './image/download (1)-Photoroom.png'
import './About.css'

function PhotoOrb() {
  const mesh = useRef()
  useFrame(s => {
    if (mesh.current) {
      mesh.current.rotation.x = s.clock.elapsedTime * 0.15
      mesh.current.rotation.y = s.clock.elapsedTime * 0.2
    }
  })
  
  return (
    <Float speed={2} floatIntensity={0.6}>
      <Sphere ref={mesh} args={[1.6, 64, 64]}>
        <MeshDistortMaterial 
          color="var(--orb-color)" 
          distort={0.4} 
          speed={2} 
          roughness={0.2} 
          metalness={0.8} 
        />
      </Sphere>
    </Float>
  )
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' } }),
}

export default function About() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18
    const y = -((e.clientY - rect.top) / rect.height - 0.5) * 18
    setTilt({ x, y })
  }

  return (
    <section id="about" className="about-section" ref={ref}>
      <div className="section-container about-container">
        
        {/* Photo/Orb Column (using user's assets) */}
        <motion.div 
          className="about-visual"
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="about__photo-card"
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            style={{ transform: `perspective(800px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)` }}>
            
            <div className="about__photo-bg orb-container glass">
              <Canvas camera={{ position: [0, 0, 4], fov: 50 }} gl={{ alpha: true }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[3, 3, 3]} intensity={1} />
                <PhotoOrb />
              </Canvas>
            </div>

            {/* Restored existing AnimatedImageStack and Photos */}
            <div className="about__photo-frame" style={{ overflow: 'visible', border: 'none', background: 'transparent', boxShadow: 'none' }}>
              <AnimatedImageStack images={[img4, img2, img4, img2]} infoInView={inView} />
              <div className="about__photo-glow" style={{ borderRadius: '24px', pointerEvents: 'none' }} />
            </div>

            <div className="about__badge about__badge--tl"><span className="about__badge-icon">🤖</span> AI Engineer</div>
            <div className="about__badge about__badge--br"><span className="about__badge-icon">🐍</span> Python Dev</div>
          </div>
        </motion.div>

        {/* Text Column */}
        <div className="about-content">
          <motion.span className="section-tag label-sm" variants={fadeUp} custom={0} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
            03 // SKILLS & IDENTITY
          </motion.span>
          
          <motion.h2 className="headline-lg" variants={fadeUp} custom={1} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
            Crafting Intelligent Systems
          </motion.h2>
          
          <motion.div className="about-bio body-md" variants={fadeUp} custom={2} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
            <p>{profile.bio}</p>
            <p>{profile.bio2}</p>
          </motion.div>

          <motion.div className="skills-container" variants={fadeUp} custom={3} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
            <h3 className="headline-md" style={{ marginBottom: '24px' }}>Core Technologies</h3>
            <div className="skills-grid">
              {profile.skills.map((skill, i) => (
                <div key={skill.name} className="skill-item glass">
                  <span className="skill-name label-md">{skill.name}</span>
                  <div className="skill-bar-bg">
                    <motion.div 
                      className="skill-bar-fill"
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${skill.level}%` } : {}}
                      transition={{ delay: 0.5 + (i * 0.1), duration: 1 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
