import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sphere, Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

function Stars() {
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(5000 * 3)
    for (let i = 0; i < 5000; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 20
      arr[i * 3 + 1] = (Math.random() - 0.5) * 20
      arr[i * 3 + 2] = (Math.random() - 0.5) * 20
    }
    return arr
  }, [])

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 15
      ref.current.rotation.y -= delta / 20
    }
  })

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial transparent color="#00E5FF" size={0.025} sizeAttenuation depthWrite={false} opacity={0.6} />
      </Points>
    </group>
  )
}

function NetworkGlobe() {
  const globeRef = useRef()
  const ringsRef = useRef()

  useFrame((state) => {
    if (globeRef.current) {
      globeRef.current.rotation.y = state.clock.elapsedTime * 0.15
    }
    if (ringsRef.current) {
      ringsRef.current.rotation.z = state.clock.elapsedTime * 0.1
    }
  })

  // Generate network points on sphere surface
  const points = useMemo(() => {
    const pts = []
    for (let i = 0; i < 200; i++) {
      const phi = Math.acos(-1 + (2 * i) / 200)
      const theta = Math.sqrt(200 * Math.PI) * phi
      pts.push([
        Math.sin(phi) * Math.cos(theta) * 2.01,
        Math.cos(phi) * 2.01,
        Math.sin(phi) * Math.sin(theta) * 2.01,
      ])
    }
    return pts
  }, [])

  const linePositions = useMemo(() => {
    const lines = []
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const dist = Math.sqrt(
          Math.pow(points[i][0] - points[j][0], 2) +
          Math.pow(points[i][1] - points[j][1], 2) +
          Math.pow(points[i][2] - points[j][2], 2)
        )
        if (dist < 0.9) {
          lines.push(...points[i], ...points[j])
        }
      }
    }
    return new Float32Array(lines)
  }, [points])

  return (
    <group ref={globeRef}>
      {/* Core sphere - wireframe */}
      <Sphere args={[2, 32, 32]}>
        <meshBasicMaterial color="#00E5FF" wireframe opacity={0.06} transparent />
      </Sphere>

      {/* Inner glow sphere */}
      <Sphere args={[1.8, 16, 16]}>
        <meshBasicMaterial color="#7C3AED" wireframe opacity={0.04} transparent />
      </Sphere>

      {/* Network lines */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#00E5FF" opacity={0.3} transparent />
      </lineSegments>

      {/* Dots */}
      {points.map((pt, i) => (
        <mesh key={i} position={pt}>
          <sphereGeometry args={[0.025, 4, 4]} />
          <meshBasicMaterial color={i % 3 === 0 ? '#00FFA3' : i % 3 === 1 ? '#00E5FF' : '#7C3AED'} />
        </mesh>
      ))}
    </group>
  )
}

function OrbitRings() {
  const r1 = useRef()
  const r2 = useRef()
  const r3 = useRef()

  useFrame((state) => {
    if (r1.current) r1.current.rotation.z = state.clock.elapsedTime * 0.3
    if (r2.current) r2.current.rotation.z = -state.clock.elapsedTime * 0.2
    if (r3.current) r3.current.rotation.x = state.clock.elapsedTime * 0.15
  })

  return (
    <>
      <mesh ref={r1} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[2.8, 0.008, 4, 100]} />
        <meshBasicMaterial color="#00E5FF" opacity={0.4} transparent />
      </mesh>
      <mesh ref={r2} rotation={[Math.PI / 3, Math.PI / 6, 0]}>
        <torusGeometry args={[3.2, 0.005, 4, 100]} />
        <meshBasicMaterial color="#7C3AED" opacity={0.3} transparent />
      </mesh>
      <mesh ref={r3} rotation={[Math.PI / 2, Math.PI / 4, 0]}>
        <torusGeometry args={[3.6, 0.004, 4, 100]} />
        <meshBasicMaterial color="#00FFA3" opacity={0.2} transparent />
      </mesh>
    </>
  )
}

export default function Globe3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 50 }}
      style={{ width: '100%', height: '100%' }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.5} />
      <Stars />
      <NetworkGlobe />
      <OrbitRings />
    </Canvas>
  )
}
