'use client'

import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Float, Text, PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'

function BuildingBlock({ position, scale, delay }: { position: [number, number, number], scale: [number, number, number], delay: number }) {
  const mesh = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (mesh.current) {
      const time = state.clock.getElapsedTime() + delay
      mesh.current.position.y = position[1] + Math.sin(time * 0.5) * 0.1
      mesh.current.rotation.y = Math.sin(time * 0.2) * 0.05
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={mesh} position={position} scale={scale}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial 
          color="#eb6a4d" 
          metalness={0.3}
          roughness={0.7}
        />
      </mesh>
    </Float>
  )
}

function ArchitecturalScene() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.05
    }
  })

  const blocks = useMemo(() => {
    const configurations = [
      { pos: [0, 0, 0] as [number, number, number], scale: [2, 3, 2] as [number, number, number], delay: 0 },
      { pos: [2.2, 0.5, 0] as [number, number, number], scale: [1.5, 2, 1.5] as [number, number, number], delay: 0.5 },
      { pos: [-2.2, 0.3, 0] as [number, number, number], scale: [1.2, 1.8, 1.2] as [number, number, number], delay: 1 },
      { pos: [0, 2.5, 0] as [number, number, number], scale: [1.5, 1, 1.5] as [number, number, number], delay: 1.5 },
      { pos: [1.5, 2, 1.5] as [number, number, number], scale: [1, 1.2, 1] as [number, number, number], delay: 2 },
      { pos: [-1.5, 1.8, -1.5] as [number, number, number], scale: [0.8, 1.5, 0.8] as [number, number, number], delay: 2.5 },
    ]
    return configurations
  }, [])

  return (
    <group ref={groupRef}>
      {blocks.map((block, index) => (
        <BuildingBlock 
          key={index}
          position={block.pos}
          scale={block.scale}
          delay={block.delay}
        />
      ))}
      
      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#f9f9f7" metalness={0.1} roughness={0.9} />
      </mesh>
      
      {/* Ambient light */}
      <ambientLight intensity={0.5} />
      
      {/* Main directional light */}
      <directionalLight position={[5, 5, 5]} intensity={1} castShadow>
        <pointLight position={[0, 0, 0]} intensity={0.5} />
      </directionalLight>
      
      {/* Fill light */}
      <pointLight position={[-5, 3, -5]} intensity={0.3} color="#ffd830" />
      
      {/* Rim light */}
      <spotLight position={[0, 10, 0]} angle={0.3} intensity={0.5} color="#eb6a4d" />
    </group>
  )
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 2, 8]} fov={45} />
        <ArchitecturalScene />
        <OrbitControls 
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 3}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-cream-50 via-cream-50/80 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-cream-50 via-transparent to-transparent pointer-events-none" />
    </div>
  )
}
