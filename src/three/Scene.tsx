import { Suspense, useEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei'
import gsap from 'gsap'
import { Avatar } from './Avatar'
import { AvatarGLB } from './AvatarGLB'
import { Desk } from './Desk'

const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Rig({ ready }: { ready: boolean }) {
  const { camera, size } = useThree()
  const intro = useRef({ z: 5.2, y: 1.9 })
  const aspect = size.width / size.height
  const narrow = aspect < 0.9
  // em tela retrato afasta a câmera para caber o personagem na largura
  const zFinal = Math.min(6, Math.max(3.35, 0.62 / (Math.tan((15 * Math.PI) / 180) * aspect)))

  useEffect(() => {
    if (!ready) return
    gsap.to(intro.current, { z: zFinal, y: 1.32, duration: reduced ? 0 : 2.4, ease: 'power3.out', delay: 0.15 })
  }, [ready, zFinal])

  useFrame((state, dt) => {
    const s = Math.min(window.scrollY / window.innerHeight, 1)
    const k = Math.min(1, dt * 3)
    const tx = state.pointer.x * 0.12
    const ty = intro.current.y + state.pointer.y * 0.05 + s * 0.08
    camera.position.x += (tx - camera.position.x) * k
    camera.position.y += (ty - camera.position.y) * k
    camera.position.z = intro.current.z + s * 0.25
    camera.lookAt(0.05, (narrow ? 1.12 : 0.92) - s * 0.04, 0.25)
  })
  return null
}

export default function Scene({ ready, active = true }: { ready: boolean; active?: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 1.9, 5.2], fov: 30 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      eventSource={document.getElementById('root')!}
      eventPrefix="client"
    >
      <Rig ready={ready} />
      <hemisphereLight args={['#e6ecff', '#20180f', 1.1]} />
      <directionalLight position={[2.2, 3.2, 3]} intensity={2.8} color="#fff4e6" />
      <directionalLight position={[-2.5, 2, -2.5]} intensity={2.4} color="#ff8ad8" />
      {/* brilho da tela do notebook no rosto */}
      <pointLight position={[0, 0.98, 0.4]} intensity={0.28} distance={1.2} decay={2} color="#e2d2ff" />
      {/* enquanto o modelo carrega, mostra o boneco de primitivas */}
      <Suspense fallback={<Avatar />}>
        <AvatarGLB />
      </Suspense>
      <Desk />
      <ContactShadows position={[0, 0.001, 0.3]} opacity={0.55} scale={3.5} blur={2.6} far={1.4} resolution={512} />
    </Canvas>
  )
}
