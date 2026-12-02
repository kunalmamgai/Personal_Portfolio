import { Float, OrbitControls } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import type { Group } from 'three'
import type { Theme } from '@/hooks/useTheme'

interface SculptureProps {
  accentHex: string
  frameHex: string
  coreHex: string
}

function ArchitecturalPrism({ accentHex, frameHex, coreHex }: SculptureProps) {
  const groupRef = useRef<Group>(null)

  useFrame((state, delta) => {
    const group = groupRef.current
    if (!group) return
    const safeDelta = Math.min(delta, 0.1)
    group.rotation.y += safeDelta * 0.24
    const targetX = state.pointer.y * 0.22
    const targetZ = -state.pointer.x * 0.16
    group.rotation.x += (targetX - group.rotation.x) * 0.05
    group.rotation.z += (targetZ - group.rotation.z) * 0.05
  })

  return (
    <Float speed={1.2} rotationIntensity={0.28} floatIntensity={0.4}>
      <group ref={groupRef}>
        <mesh>
          <icosahedronGeometry args={[1.45, 0]} />
          <meshStandardMaterial color={frameHex} wireframe metalness={0.35} roughness={0.45} />
        </mesh>

        <mesh>
          <octahedronGeometry args={[0.74, 0]} />
          <meshStandardMaterial
            color={coreHex}
            metalness={0.65}
            roughness={0.28}
            emissive={accentHex}
            emissiveIntensity={0.18}
          />
        </mesh>

        <mesh rotation={[Math.PI / 3, Math.PI / 6, 0]}>
          <torusGeometry args={[1.76, 0.015, 16, 96]} />
          <meshStandardMaterial color={accentHex} roughness={0.3} metalness={0.5} />
        </mesh>
      </group>
    </Float>
  )
}

export interface HeroScene3DProps {
  theme: Theme
  onContextLost: () => void
}

export default function HeroScene3D({ theme, onContextLost }: HeroScene3DProps) {
  const isDark = theme === 'dark'
  const accentHex = isDark ? '#34D399' : '#0D6E52'
  const frameHex = isDark ? '#A7A59D' : '#42403A'
  const coreHex = isDark ? '#182420' : '#E7F3EE'
  const canvasDomRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasDomRef.current
    if (!canvas) return
    const handleLost = (event: Event) => {
      event.preventDefault()
      onContextLost()
    }
    canvas.addEventListener('webglcontextlost', handleLost)
    return () => canvas.removeEventListener('webglcontextlost', handleLost)
  }, [onContextLost])

  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 4.8], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          canvasDomRef.current = gl.domElement
        }}
      >
        <ambientLight intensity={isDark ? 0.65 : 0.9} />
        <directionalLight position={[4, 5, 5]} intensity={1.3} color="#ffffff" />
        <pointLight position={[-4, -3, -2]} intensity={0.9} color={accentHex} />
        <ArchitecturalPrism accentHex={accentHex} frameHex={frameHex} coreHex={coreHex} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.06}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={(2 * Math.PI) / 3}
        />
      </Canvas>
    </div>
  )
}
