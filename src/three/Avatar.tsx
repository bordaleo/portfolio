/*
 * Avatar provisório, feito só com primitivas.
 * Mesma ideia do modelo final: um clipe "Blink" tocado pelo AnimationMixer,
 * cabeça seguindo o cursor e mãos digitando. Quando o GLB do Meshy chegar,
 * este componente é trocado por um <AvatarGLB> que toca os clipes do arquivo.
 */
import { useEffect, useMemo, useRef } from 'react'
import { useFrame, type ThreeElements } from '@react-three/fiber'
import * as THREE from 'three'

const C = {
  skin: '#c68b67',
  hair: '#141110',
  shirt: '#18191c',
  jeans: '#27304a',
  shoe: '#e8e4dc',
  eye: '#f5f2ec',
  pupil: '#24170f',
  brow: '#1a1411',
  lip: '#7d4a3a',
}

type MeshProps = ThreeElements['mesh']

function Part({ color, rough = 0.75, children, ...p }: MeshProps & { color: string; rough?: number }) {
  return (
    <mesh castShadow {...p}>
      {children}
      <meshStandardMaterial color={color} roughness={rough} />
    </mesh>
  )
}

function Capsule({ r, l, color, ...p }: MeshProps & { r: number; l: number; color: string }) {
  return (
    <Part color={color} {...p}>
      <capsuleGeometry args={[r, l, 8, 16]} />
    </Part>
  )
}

function Hair() {
  // Corte curto com franja caindo na testa, como na foto
  // mechas da franja distribuídas no arco da testa (ângulo, altura, comprimento)
  const strands = useMemo(() => {
    const out: [number, number, number][] = []
    const n = 11
    for (let i = 0; i < n; i++) {
      const a = -1.05 + (2.1 * i) / (n - 1)
      out.push([a, 0.066 + Math.abs(a) * 0.012 + (i % 2) * 0.006, 0.07 + ((i * 7) % 3) * 0.008])
    }
    // laterais, acima das orelhas
    for (const a of [-1.45, -1.7, 1.45, 1.7]) out.push([a, 0.04, 0.06])
    return out
  }, [])
  return (
    <group>
      <Part color={C.hair} rough={0.95} rotation={[-0.42, 0, 0]} scale={[1.05, 1.12, 1.06]}>
        <sphereGeometry args={[0.134, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
      </Part>
      {strands.map(([a, y, len], i) => (
        <group key={i} rotation={[0, a, 0]}>
          <Part color={C.hair} rough={0.95} position={[0, y, 0.122]} rotation={[Math.PI - 0.32, 0, ((i % 3) - 1) * 0.12]}>
            <coneGeometry args={[0.026, len, 8]} />
          </Part>
        </group>
      ))}
      {/* volume e textura no topo */}
      {[
        [0, 0.122, 0.03, 0.085],
        [0.05, 0.112, -0.01, 0.065],
        [-0.05, 0.114, 0.0, 0.07],
        [0.0, 0.11, -0.06, 0.075],
      ].map(([x, y, z, r], i) => (
        <Part key={i} color={C.hair} rough={0.95} position={[x, y, z]} scale={[1.15, 0.6, 1]}>
          <icosahedronGeometry args={[r, 2]} />
        </Part>
      ))}
    </group>
  )
}

export function Avatar() {
  const root = useRef<THREE.Group>(null!)
  const torso = useRef<THREE.Group>(null!)
  const chest = useRef<THREE.Mesh>(null!)
  const head = useRef<THREE.Group>(null!)
  const pupilL = useRef<THREE.Mesh>(null!)
  const pupilR = useRef<THREE.Mesh>(null!)
  const shoulderL = useRef<THREE.Group>(null!)
  const shoulderR = useRef<THREE.Group>(null!)
  const elbowL = useRef<THREE.Group>(null!)
  const elbowR = useRef<THREE.Group>(null!)
  const mixer = useRef<THREE.AnimationMixer | null>(null)
  const wave = useRef({ until: 0, w: 0, req: false })

  // Clipe "Blink": as pálpebras fecham achatando os olhos no eixo Y
  const blinkClip = useMemo(() => {
    const t = [0, 0.06, 0.15]
    const v = [1, 1, 1, 1, 0.08, 1, 1, 1, 1]
    return new THREE.AnimationClip('Blink', 0.15, [
      new THREE.VectorKeyframeTrack('eyeL.scale', t, v),
      new THREE.VectorKeyframeTrack('eyeR.scale', t, v),
    ])
  }, [])

  useEffect(() => {
    const m = new THREE.AnimationMixer(root.current)
    mixer.current = m
    const blink = m.clipAction(blinkClip)
    blink.setLoop(THREE.LoopOnce, 1)
    const timers: number[] = []
    const loop = () => {
      blink.reset().play()
      if (Math.random() < 0.25) timers.push(window.setTimeout(() => blink.reset().play(), 230))
      timers.push(window.setTimeout(loop, 2000 + Math.random() * 3500))
    }
    timers.push(window.setTimeout(loop, 1600))
    return () => {
      timers.forEach(clearTimeout)
      m.stopAllAction()
    }
  }, [blinkClip])

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    mixer.current?.update(dt)

    // aceno ao clicar
    const wv = wave.current
    if (wv.req) {
      wv.until = t + 1.8
      wv.req = false
    }
    const target = t < wv.until ? 1 : 0
    wv.w += (target - wv.w) * Math.min(1, dt * 6)
    const w = wv.w

    // respiração
    chest.current.scale.y = 1 + Math.sin(t * 1.7) * 0.012
    torso.current.rotation.y = state.pointer.x * 0.06

    // cabeça segue o cursor (olha um pouco para o notebook quando parado)
    const lookX = THREE.MathUtils.lerp(0.18 - state.pointer.y * 0.28, -0.05, w)
    const lookY = THREE.MathUtils.lerp(state.pointer.x * 0.55, 0, w)
    head.current.rotation.x += (lookX - head.current.rotation.x) * Math.min(1, dt * 5)
    head.current.rotation.y += (lookY - head.current.rotation.y) * Math.min(1, dt * 5)
    const px = THREE.MathUtils.clamp(state.pointer.x, -1, 1) * 0.006
    const py = THREE.MathUtils.clamp(state.pointer.y, -1, 1) * 0.005
    pupilL.current.position.set(px, py, 0.016)
    pupilR.current.position.set(px, py, 0.016)

    // digitando: antebraços batendo em ritmos diferentes
    const typeL = Math.sin(t * 17) * 0.05 + Math.sin(t * 7.3) * 0.03
    const typeR = Math.sin(t * 15 + 1.3) * 0.05 + Math.sin(t * 6.1) * 0.03
    elbowL.current.rotation.x = -1.2 + typeL
    elbowR.current.rotation.x = THREE.MathUtils.lerp(-1.2 + typeR, -0.25, w)
    elbowR.current.rotation.z = w * (0.35 + Math.sin(t * 11) * 0.45)
    shoulderR.current.rotation.x = THREE.MathUtils.lerp(-0.5, 0, w)
    shoulderR.current.rotation.z = THREE.MathUtils.lerp(0.1, -2.55, w)
    shoulderL.current.rotation.z = -0.1
  })

  const arm = (side: 1 | -1, sRef: React.RefObject<THREE.Group>, eRef: React.RefObject<THREE.Group>) => (
    <group ref={sRef} position={[side * 0.205, 0.46, 0]} rotation={[-0.5, 0, side * -0.1]}>
      <Part color={C.shirt} position={[0, -0.02, 0]}>
        <sphereGeometry args={[0.062, 16, 12]} />
      </Part>
      <Capsule r={0.05} l={0.12} color={C.shirt} position={[0, -0.09, 0]} />
      <Capsule r={0.044} l={0.12} color={C.skin} position={[0, -0.2, 0]} />
      <group ref={eRef} position={[0, -0.3, 0]} rotation={[-1.2, 0, 0]}>
        <Capsule r={0.041} l={0.2} color={C.skin} position={[0, -0.13, 0]} />
        <Part color={C.skin} position={[0, -0.27, 0.005]} scale={[1, 1.2, 0.5]}>
          <sphereGeometry args={[0.045, 16, 12]} />
        </Part>
      </group>
    </group>
  )

  return (
    <group
      ref={root}
      onClick={(e) => {
        e.stopPropagation()
        wave.current.req = true
      }}
      onPointerOver={() => (document.body.style.cursor = 'pointer')}
      onPointerOut={() => (document.body.style.cursor = '')}
    >
      {/* pernas (sentado) */}
      {[-1, 1].map((s) => (
        <group key={s}>
          <Capsule r={0.075} l={0.28} color={C.jeans} position={[s * 0.1, 0.5, 0.18]} rotation={[Math.PI / 2, 0, 0]} />
          <Capsule r={0.062} l={0.32} color={C.jeans} position={[s * 0.1, 0.29, 0.4]} />
          <Part color={C.shoe} position={[s * 0.1, 0.04, 0.46]}>
            <boxGeometry args={[0.1, 0.07, 0.2]} />
          </Part>
        </group>
      ))}

      {/* tronco */}
      <group ref={torso} position={[0, 0.52, 0]}>
        <mesh ref={chest} position={[0, 0.3, 0]} scale={[1.18, 1, 0.72]} castShadow>
          <capsuleGeometry args={[0.16, 0.26, 8, 20]} />
          <meshStandardMaterial color={C.shirt} roughness={0.85} />
        </mesh>
        <Capsule r={0.048} l={0.06} color={C.skin} position={[0, 0.53, 0]} />

        {arm(1, shoulderL, elbowL)}
        {arm(-1, shoulderR, elbowR)}

        {/* cabeça: pivô no pescoço */}
        <group ref={head} position={[0, 0.56, 0]}>
          <group position={[0, 0.15, 0]}>
            <Part color={C.skin} rough={0.6} scale={[1, 1.12, 1.02]}>
              <sphereGeometry args={[0.13, 40, 32]} />
            </Part>
            {/* maxilar */}
            <Part color={C.skin} rough={0.6} position={[0, -0.07, 0.02]} scale={[0.85, 0.6, 0.9]}>
              <sphereGeometry args={[0.11, 32, 16]} />
            </Part>
            {[-1, 1].map((s) => (
              <Part key={s} color={C.skin} position={[s * 0.128, -0.005, 0]} scale={[0.5, 1, 0.8]}>
                <sphereGeometry args={[0.028, 12, 12]} />
              </Part>
            ))}
            {/* olhos (o clipe Blink anima a escala destes grupos) */}
            <group name="eyeL" position={[0.046, 0.012, 0.112]}>
              <Part color={C.eye} rough={0.3} scale={[1, 1, 0.6]}>
                <sphereGeometry args={[0.02, 16, 16]} />
              </Part>
              <mesh ref={pupilL} position={[0, 0, 0.016]}>
                <sphereGeometry args={[0.0105, 16, 16]} />
                <meshStandardMaterial color={C.pupil} roughness={0.2} />
              </mesh>
            </group>
            <group name="eyeR" position={[-0.046, 0.012, 0.112]}>
              <Part color={C.eye} rough={0.3} scale={[1, 1, 0.6]}>
                <sphereGeometry args={[0.02, 16, 16]} />
              </Part>
              <mesh ref={pupilR} position={[0, 0, 0.016]}>
                <sphereGeometry args={[0.0105, 16, 16]} />
                <meshStandardMaterial color={C.pupil} roughness={0.2} />
              </mesh>
            </group>
            {[-1, 1].map((s) => (
              <Part key={s} color={C.brow} position={[s * 0.047, 0.045, 0.118]} rotation={[0, 0, s * -0.08]}>
                <boxGeometry args={[0.045, 0.009, 0.012]} />
              </Part>
            ))}
            <Part color={C.skin} rough={0.6} position={[0, -0.022, 0.128]} scale={[0.8, 1, 1]}>
              <sphereGeometry args={[0.017, 16, 16]} />
            </Part>
            <Part color={C.lip} position={[0, -0.068, 0.118]}>
              <boxGeometry args={[0.036, 0.008, 0.01]} />
            </Part>
            <Hair />
          </group>
        </group>
      </group>
    </group>
  )
}
