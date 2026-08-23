import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { motion } from 'framer-motion'
import * as THREE from 'three'
import GLBViewer from './GLBViewer'
import './Hero.css'

// Living Particles that react to pointer
function Particles() {
  const mesh = useRef()
  const { mouse, viewport } = useThree()
  const count = 300
  const dummy = useMemo(() => new THREE.Object3D(), [])
  
  const particles = useMemo(() => {
    const temp = []
    for (let i = 0; i < count; i++) {
      const t = Math.random() * 100
      const factor = 20 + Math.random() * 100
      const speed = 0.01 + Math.random() / 200
      const xFactor = -5 + Math.random() * 10
      const yFactor = -5 + Math.random() * 10
      const zFactor = -5 + Math.random() * 10
      temp.push({ t, factor, speed, xFactor, yFactor, zFactor, mx: 0, my: 0 })
    }
    return temp
  }, [count])

  useFrame(() => {
    particles.forEach((particle, i) => {
      let { t, factor, speed, xFactor, yFactor, zFactor } = particle
      t = particle.t += speed / 2
      const a = Math.cos(t) + Math.sin(t * 1) / 10
      const b = Math.sin(t) + Math.cos(t * 2) / 10
      const s = Math.cos(t)
      
      particle.mx += (mouse.x * viewport.width - particle.mx) * 0.01
      particle.my += (mouse.y * viewport.height - particle.my) * 0.01
      
      dummy.position.set(
        (particle.mx / 10) + a + xFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 1) * factor) / 10,
        (particle.my / 10) + b + yFactor + Math.sin((t / 10) * factor) + (Math.cos(t * 2) * factor) / 10,
        (particle.my / 10) + b + zFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 3) * factor) / 10
      )
      dummy.scale.set(s, s, s)
      dummy.rotation.set(s * 5, s * 5, s * 5)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[null, null, count]}>
      <dodecahedronGeometry args={[0.02, 0]} />
      <meshStandardMaterial color="#888888" roughness={0.5} />
    </instancedMesh>
  )
}

export default function Hero() {
  const prefersReduced = typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false

  return (
    <section id="home" className="hero-section">
      {!prefersReduced && (
        <div className="hero-canvas-container">
          <Canvas camera={{ position: [0, 0, 5], fov: 75 }} gl={{ alpha: true }}>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
            <Particles />
          </Canvas>
        </div>
      )}

      {/* User's existing small_robot.glb reinstated */}
      <div className="hero-model-container">
        <GLBViewer url="/small_robot.glb" scale={0.9} position={[0, -1.0, 0]} isFloat={true} preset="dawn" ambientIntensity={0.8} dirIntensity={1} />
      </div>

      <div className="section-container hero-content">
        <motion.div 
          className="hero-tag"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          // USER_PROFILE
        </motion.div>

        <motion.h1 
          className="display-xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Aniket<br /><span className="gradient-text">Verma</span>
        </motion.h1>
        
        <motion.p 
          className="hero-subtitle body-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          Final-year B.Tech CS(AI&ML) student, specializing in applied ML, 
          agentic AI systems, and full-stack intelligent products.
        </motion.p>
        
        <motion.div 
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <a href="#projects" className="liquid-btn liquid-btn--primary">
            View Projects
          </a>
          <a href="#contact" className="liquid-btn liquid-btn--secondary">
            Contact Me
          </a>
        </motion.div>
      </div>
    </section>
  )
}
