import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export const ACCENT = '#b98cff'

type Entry = { k: 'cmd' | 'out' | 'pause'; t?: string; d?: number }

const SCRIPT: Entry[] = [
  { k: 'cmd', t: 'git pull origin main' },
  { k: 'out', t: 'Already up to date.' },
  { k: 'cmd', t: 'docker compose up -d' },
  { k: 'out', t: '✔ db      Started' },
  { k: 'out', t: '✔ redis   Started' },
  { k: 'out', t: '✔ api     Started' },
  { k: 'out', t: '✔ worker  Started' },
  { k: 'cmd', t: 'python manage.py migrate' },
  { k: 'out', t: '  Applying reembolsos... OK' },
  { k: 'cmd', t: 'pytest -q' },
  { k: 'out', t: '................................ [100%]' },
  { k: 'cmd', t: 'curl -s localhost:8000/health' },
  { k: 'out', t: '{"status": "ok", "db": "up"}' },
  { k: 'pause', d: 1.4 },
  { k: 'cmd', t: 'git push origin main' },
  { k: 'out', t: '✔ deploy started' },
  { k: 'pause', d: 2.5 },
]

function useTerminalTexture() {
  const { ctx, tex } = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = 640
    c.height = 400
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = 4
    return { ctx: c.getContext('2d')!, tex: t }
  }, [])

  const st = useRef({ lines: [] as { k: 'cmd' | 'out'; t: string }[], i: 0, typed: 0, acc: 0, wait: 0.6, blink: 0 })

  const draw = (cursorOn: boolean) => {
    const s = st.current
    ctx.fillStyle = '#0e0c12'
    ctx.fillRect(0, 0, 640, 400)
    ctx.fillStyle = '#18151e'
    ctx.fillRect(0, 0, 640, 38)
    ;['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => {
      ctx.fillStyle = c
      ctx.beginPath()
      ctx.arc(22 + i * 22, 19, 7, 0, Math.PI * 2)
      ctx.fill()
    })
    ctx.fillStyle = '#7d877f'
    ctx.font = '16px "JetBrains Mono", monospace'
    ctx.fillText('leo@dev: ~/plataforma', 250, 25)

    ctx.font = '19px "JetBrains Mono", monospace'
    const rows = s.lines.slice(-12)
    rows.forEach((l, idx) => {
      const y = 72 + idx * 27
      if (l.k === 'cmd') {
        ctx.fillStyle = ACCENT
        ctx.fillText('➜ ~', 18, y)
        ctx.fillStyle = '#eef2ea'
        ctx.fillText(l.t, 70, y)
        if (idx === rows.length - 1 && cursorOn) {
          const w = ctx.measureText(l.t).width
          ctx.fillStyle = ACCENT
          ctx.fillRect(72 + w, y - 16, 10, 20)
        }
      } else {
        ctx.fillStyle = l.t.startsWith('✔') ? ACCENT : '#98a39a'
        ctx.fillText(l.t, 18, y)
      }
    })
    tex.needsUpdate = true
  }

  useFrame((_, dt) => {
    const s = st.current
    s.acc += dt
    s.blink += dt
    if (s.acc < 0.045) return
    const step = s.acc
    s.acc = 0
    if (s.wait > 0) {
      s.wait -= step
      draw(Math.floor(s.blink * 2) % 2 === 0)
      return
    }
    const e = SCRIPT[s.i]
    if (!e) {
      s.lines = []
      s.i = 0
      s.wait = 0.4
    } else if (e.k === 'cmd') {
      if (s.typed === 0) s.lines.push({ k: 'cmd', t: '' })
      s.typed++
      s.lines[s.lines.length - 1].t = e.t!.slice(0, s.typed)
      if (s.typed >= e.t!.length) {
        s.typed = 0
        s.i++
        s.wait = 0.35
      }
    } else if (e.k === 'out') {
      s.lines.push({ k: 'out', t: e.t! })
      s.i++
      s.wait = 0.09
    } else {
      s.i++
      s.wait = e.d ?? 1
    }
    draw(true)
  })

  return tex
}

function useLogoTexture() {
  return useMemo(() => {
    const c = document.createElement('canvas')
    c.width = c.height = 256
    const ctx = c.getContext('2d')!
    ctx.fillStyle = '#2a2d31'
    ctx.fillRect(0, 0, 256, 256)
    ctx.fillStyle = ACCENT
    ctx.font = 'bold 96px "Bricolage Grotesque", sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('LB.', 128, 132)
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    return t
  }, [])
}

const WOOD = '#3b3029'
const METAL = '#2a2d31'

export function Desk() {
  const term = useTerminalTexture()
  const logo = useLogoTexture()

  return (
    <group>
      {/* tampo e pés */}
      <mesh position={[0, 0.7, 0.53]} receiveShadow castShadow>
        <boxGeometry args={[1.6, 0.04, 0.64]} />
        <meshStandardMaterial color={WOOD} roughness={0.6} />
      </mesh>
      {[-0.75, 0.75].map((x) =>
        [0.26, 0.8].map((z) => (
          <mesh key={`${x}${z}`} position={[x, 0.34, z]} castShadow>
            <boxGeometry args={[0.04, 0.68, 0.04]} />
            <meshStandardMaterial color={METAL} roughness={0.4} metalness={0.6} />
          </mesh>
        )),
      )}

      {/* mouse: a animação de digitar leva a mão direita até aqui */}
      <mesh position={[-0.255, 0.721, 0.36]} receiveShadow>
        <boxGeometry args={[0.16, 0.003, 0.14]} />
        <meshStandardMaterial color="#141419" roughness={0.9} />
      </mesh>
      <mesh position={[-0.255, 0.734, 0.36]} scale={[0.55, 0.32, 1]} castShadow>
        <sphereGeometry args={[0.04, 20, 12]} />
        <meshStandardMaterial color={METAL} roughness={0.35} metalness={0.5} />
      </mesh>

      {/* notebook: tela virada para o personagem, logo para a câmera */}
      <mesh position={[0, 0.728, 0.43]} castShadow>
        <boxGeometry args={[0.36, 0.016, 0.24]} />
        <meshStandardMaterial color={METAL} roughness={0.35} metalness={0.7} />
      </mesh>
      <group position={[0, 0.736, 0.55]} rotation={[0.22, 0, 0]}>
        <mesh position={[0, 0.115, 0]} castShadow>
          <boxGeometry args={[0.36, 0.23, 0.012]} />
          <meshStandardMaterial color={METAL} roughness={0.35} metalness={0.7} />
        </mesh>
        <mesh position={[0, 0.115, -0.007]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[0.33, 0.2]} />
          <meshBasicMaterial color="#efe4ff" toneMapped={false} />
        </mesh>
        <mesh position={[0, 0.115, 0.0065]}>
          <planeGeometry args={[0.09, 0.09]} />
          <meshBasicMaterial map={logo} toneMapped={false} />
        </mesh>
      </group>

      {/* monitor lateral com o terminal */}
      <group position={[0.6, 0.72, 0.42]} rotation={[0, -0.95, 0]}>
        <mesh position={[0, 0.05, 0]} castShadow>
          <boxGeometry args={[0.04, 0.1, 0.04]} />
          <meshStandardMaterial color={METAL} metalness={0.6} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.005, 0]}>
          <boxGeometry args={[0.18, 0.01, 0.12]} />
          <meshStandardMaterial color={METAL} metalness={0.6} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.27, -0.01]} castShadow>
          <boxGeometry args={[0.56, 0.36, 0.025]} />
          <meshStandardMaterial color="#141619" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.27, 0.0035]}>
          <planeGeometry args={[0.53, 0.331]} />
          <meshBasicMaterial map={term} toneMapped={false} />
        </mesh>
      </group>

      {/* caneca */}
      <group position={[-0.45, 0.72, 0.42]}>
        <mesh position={[0, 0.05, 0]} castShadow>
          <cylinderGeometry args={[0.04, 0.036, 0.1, 24]} />
          <meshStandardMaterial color="#e8e4dc" roughness={0.4} />
        </mesh>
        <mesh position={[0.045, 0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.022, 0.007, 8, 16]} />
          <meshStandardMaterial color="#e8e4dc" roughness={0.4} />
        </mesh>
      </group>

      {/* planta */}
      <group position={[-0.66, 0.72, 0.68]}>
        <mesh position={[0, 0.06, 0]} castShadow>
          <cylinderGeometry args={[0.055, 0.045, 0.12, 20]} />
          <meshStandardMaterial color="#b9654a" roughness={0.8} />
        </mesh>
        {[
          [0, 0.2, 0, 0.07],
          [0.05, 0.16, 0.02, 0.05],
          [-0.05, 0.17, -0.02, 0.055],
          [0.01, 0.27, 0.01, 0.045],
        ].map(([x, y, z, r], i) => (
          <mesh key={i} position={[x, y, z]} castShadow>
            <icosahedronGeometry args={[r, 1]} />
            <meshStandardMaterial color="#3f7a45" roughness={0.8} flatShading />
          </mesh>
        ))}
      </group>

      {/* cadeira */}
      <group position={[0, 0, -0.02]}>
        <mesh position={[0, 0.44, 0.02]} castShadow>
          <boxGeometry args={[0.48, 0.06, 0.46]} />
          <meshStandardMaterial color="#202226" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.82, -0.22]} rotation={[-0.08, 0, 0]} castShadow>
          <boxGeometry args={[0.46, 0.62, 0.06]} />
          <meshStandardMaterial color="#202226" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 0.4, 12]} />
          <meshStandardMaterial color={METAL} metalness={0.7} roughness={0.3} />
        </mesh>
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} position={[0, 0.03, 0]} rotation={[0, (i / 5) * Math.PI * 2, 0]}>
            <boxGeometry args={[0.03, 0.025, 0.5]} />
            <meshStandardMaterial color={METAL} metalness={0.7} roughness={0.3} />
          </mesh>
        ))}
      </group>
    </group>
  )
}
