'use client'

import React, { Suspense, useRef, useState, useEffect } from 'react'
import { ensureR3FCompatibility } from '../utils/r3fPolyfill'

interface GLBViewerProps {
  url: string
  scale?: number
  position?: [number, number, number]
  rotation?: [number, number, number]
  cameraPosition?: [number, number, number]
  autoRotate?: boolean
  autoRotateSpeed?: number
  isFloat?: boolean
  preset?: any
  ambientIntensity?: number
  dirIntensity?: number
}

function InnerModel({ R3F, url, scale = 1, position = [0, 0, 0], rotation = [0, 0, 0], isFloat = false }: any) {
  const { useGLTF, Float } = R3F
  const { scene } = useGLTF(url)
  const group = useRef<any>(null)

  if (isFloat) {
    return (
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <primitive object={scene} scale={scale} position={position} rotation={rotation} />
      </Float>
    )
  }

  return <primitive ref={group} object={scene} scale={scale} position={position} rotation={rotation} />
}

export default function GLBViewer(props: GLBViewerProps) {
  const [R3F, setR3F] = useState<any>(null)

  useEffect(() => {
    let active = true
    ensureR3FCompatibility()

    Promise.all([
      import('@react-three/fiber'),
      import('@react-three/drei'),
    ]).then(([fiber, drei]) => {
      if (active) {
        setR3F({
          Canvas: fiber.Canvas,
          OrbitControls: drei.OrbitControls,
          useGLTF: drei.useGLTF,
          Environment: drei.Environment,
          Float: drei.Float,
        })
      }
    }).catch(err => {
      console.error('Failed to load React Three Fiber:', err)
    })

    return () => {
      active = false
    }
  }, [])

  if (!R3F) return null

  const { Canvas, OrbitControls, Environment } = R3F
  const cameraPosition = props.cameraPosition || [0, 0, 5]
  const ambientIntensity = props.ambientIntensity ?? 1
  const dirIntensity = props.dirIntensity ?? 2
  const preset = props.preset || 'city'
  const autoRotate = props.autoRotate ?? true
  const autoRotateSpeed = props.autoRotateSpeed ?? 1

  return (
    <Canvas camera={{ position: cameraPosition, fov: 50 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={ambientIntensity} />
      <directionalLight position={[10, 10, 10]} intensity={dirIntensity} />
      <Environment preset={preset} />
      <Suspense fallback={null}>
        <InnerModel R3F={R3F} {...props} />
      </Suspense>
      <OrbitControls autoRotate={autoRotate} autoRotateSpeed={autoRotateSpeed} enableZoom={false} enablePan={false} />
    </Canvas>
  )
}
