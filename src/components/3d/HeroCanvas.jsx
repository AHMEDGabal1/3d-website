import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Environment, Stars } from '@react-three/drei'
import * as THREE from 'three'

function GeometricObject({ mousePosition }) {
  const meshRef = useRef()
  const wireframeRef = useRef()
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    
    if (meshRef.current) {
      meshRef.current.rotation.x = time * 0.2 + mousePosition.y * 0.5
      meshRef.current.rotation.y = time * 0.3 + mousePosition.x * 0.5
    }
    
    if (wireframeRef.current) {
      wireframeRef.current.rotation.x = time * 0.15 - mousePosition.y * 0.3
      wireframeRef.current.rotation.y = time * 0.25 - mousePosition.x * 0.3
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <group>
        <mesh ref={wireframeRef}>
          <icosahedronGeometry args={[2.5, 1]} />
          <meshBasicMaterial 
            color="#00d4ff" 
            wireframe 
            transparent 
            opacity={0.3}
          />
        </mesh>
        
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[2, 0]} />
          <MeshDistortMaterial
            color="#8b5cf6"
            emissive="#00d4ff"
            emissiveIntensity={0.5}
            roughness={0.1}
            metalness={0.9}
            distort={0.3}
            speed={2}
            transparent
            opacity={0.9}
          />
        </mesh>
        
        <mesh scale={1.5}>
          <icosahedronGeometry args={[1.5, 2]} />
          <meshBasicMaterial 
            color="#ec4899" 
            wireframe 
            transparent 
            opacity={0.15}
          />
        </mesh>
      </group>
    </Float>
  )
}

function Particles() {
  const particleCount = 500
  const positions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20
    }
    return pos
  }, [])

  const particleRef = useRef()
  
  useFrame((state) => {
    if (particleRef.current) {
      particleRef.current.rotation.y = state.clock.getElapsedTime() * 0.02
    }
  })

  return (
    <points ref={particleRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#00d4ff"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  )
}

function Scene({ mousePosition }) {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00d4ff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8b5cf6" />
      <pointLight position={[0, 0, 5]} intensity={0.8} color="#ec4899" />
      
      <GeometricObject mousePosition={mousePosition} />
      <Particles />
      <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
      
      <Environment preset="night" />
    </>
  )
}

export default function HeroCanvas({ mousePosition }) {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <Scene mousePosition={mousePosition} />
      </Canvas>
    </div>
  )
}
