import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars, Cloud } from '@react-three/drei'
import * as THREE from 'three'

function AmbientScene({ theme }) {
  const isDark = theme === 'dark'
  const fogColor = isDark ? '#050505' : '#fbf9f9'
  
  return (
    <>
      <color attach="background" args={[fogColor]} />
      <fog attach="fog" args={[fogColor, 5, 20]} />
      <ambientLight intensity={isDark ? 0.2 : 0.8} />
      <directionalLight position={[10, 10, 5]} intensity={isDark ? 0.5 : 1} color={isDark ? '#aaaaaa' : '#ffffff'} />
      
      {isDark && (
        <Stars radius={50} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
      )}
      
      {/* Subtle clouds for depth */}
      <Cloud position={[-4, -2, -10]} speed={0.2} opacity={isDark ? 0.1 : 0.5} color={isDark ? '#444' : '#fff'} />
      <Cloud position={[4, 2, -15]} speed={0.2} opacity={isDark ? 0.1 : 0.3} color={isDark ? '#333' : '#fff'} />
    </>
  )
}

export default function AmbientBackground({ theme }) {
  // Respect prefers-reduced-motion
  if (typeof window !== 'undefined') {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return null
  }

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }} gl={{ antialias: false, alpha: false }}>
        <AmbientScene theme={theme} />
      </Canvas>
    </div>
  )
}
