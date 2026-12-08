import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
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

// tampa do notebook vista de trás: alumínio escovado + adesivos de dev
function useLidTexture() {
  return useMemo(() => {
    const W = 720
    const H = 460
    const c = document.createElement('canvas')
    c.width = W
    c.height = H
    const ctx = c.getContext('2d')!
    const g = ctx.createLinearGradient(0, 0, W, H)
    g.addColorStop(0, '#5a606a')
    g.addColorStop(1, '#3c4148')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, W, H)
    // escovado
    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.025})`
      ctx.fillRect(0, Math.random() * H, W, 1)
    }
    const sticker = (x: number, y: number, rot: number, draw: () => void) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rot)
      ctx.shadowColor = 'rgba(0,0,0,0.35)'
      ctx.shadowBlur = 6
      ctx.shadowOffsetY = 2
      draw()
      ctx.restore()
    }
    const pill = (w: number, h: number, r: number, bg: string) => {
      ctx.beginPath()
      ctx.roundRect(-w / 2, -h / 2, w, h, r)
      ctx.fillStyle = bg
      ctx.fill()
      ctx.shadowColor = 'transparent'
    }
    const text = (t: string, color: string, size: number, font = '"JetBrains Mono", monospace') => {
      ctx.fillStyle = color
      ctx.font = `bold ${size}px ${font}`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(t, 0, 2)
    }
    sticker(120, 95, -0.18, () => {
      pill(150, 70, 35, '#3776ab')
      text('py', '#ffd43b', 44)
    })
    sticker(600, 90, 0.12, () => {
      pill(120, 120, 60, '#0c4b33')
      text('dj', '#ffffff', 56)
    })
    sticker(110, 370, 0.1, () => {
      pill(170, 74, 14, '#16171b')
      text('</>', ACCENT, 46)
    })
    sticker(605, 365, -0.14, () => {
      pill(150, 80, 18, '#f2efe8')
      text('SQL', '#336791', 40)
    })
    sticker(470, 405, 0.05, () => {
      pill(130, 52, 26, '#d97757')
      text(':wq', '#1a1a1a', 30)
    })
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = 8
    return t
  }, [])
}

// logo da tampa: "LB." roxo com brilho, fundo transparente
function useLogoTexture() {
  return useMemo(() => {
    const c = document.createElement('canvas')
    c.width = c.height = 256
    const ctx = c.getContext('2d')!
    ctx.fillStyle = ACCENT
    ctx.font = 'bold 96px "Bricolage Grotesque", sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.shadowColor = ACCENT
    ctx.shadowBlur = 28
    ctx.fillText('LB.', 128, 132)
    ctx.shadowBlur = 0
    ctx.fillStyle = '#efe4ff'
    ctx.fillText('LB.', 128, 132)
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    return t
  }, [])
}

// teclado retroiluminado (visto de cima)
function useKeyboardTexture() {
  return useMemo(() => {
    const W = 640
    const H = 220
    const c = document.createElement('canvas')
    c.width = W
    c.height = H
    const ctx = c.getContext('2d')!
    ctx.fillStyle = '#1b1d21'
    ctx.fillRect(0, 0, W, H)
    const rows = 5
    const kh = H / rows
    for (let r = 0; r < rows; r++) {
      const n = r === 4 ? 9 : 14
      const kw = W / n
      for (let k = 0; k < n; k++) {
        let x = k * kw
        let w = kw
        if (r === 4 && k === 4) w = kw * 1.0
        ctx.fillStyle = '#0d0e10'
        ctx.beginPath()
        ctx.roundRect(x + 3, r * kh + 3, w - 6, kh - 6, 5)
        ctx.fill()
        ctx.strokeStyle = 'rgba(185,140,255,0.35)'
        ctx.lineWidth = 1.5
        ctx.stroke()
        x += w
      }
    }
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    return t
  }, [])
}

// teste: vaso de planta na mesa (false = sem vaso)
const SHOW_PLANT = false

const WOOD = '#3b3029'
const METAL = '#2a2d31'

// bonequinho do Claude (mascote laranja em blocos) virado para o avatar
const CLAUDE_ORANGE = '#d97757'
function ClaudeFigure(props: { position: [number, number, number]; rotationY: number }) {
  const legH = 0.022
  const body = { w: 0.11, h: 0.07, d: 0.06 }
  const by = legH + body.h / 2
  return (
    <group position={props.position} rotation={[0, props.rotationY, 0]} scale={0.72}>
      <mesh position={[0, by, 0]} castShadow>
        <boxGeometry args={[body.w, body.h, body.d]} />
        <meshStandardMaterial color={CLAUDE_ORANGE} roughness={0.55} />
      </mesh>
      {[-1, 1].map((sx) => (
        <mesh key={`a${sx}`} position={[sx * (body.w / 2 + 0.011), by - 0.004, 0]} castShadow>
          <boxGeometry args={[0.022, 0.022, 0.03]} />
          <meshStandardMaterial color={CLAUDE_ORANGE} roughness={0.55} />
        </mesh>
      ))}
      {[-0.04, -0.016, 0.016, 0.04].map((x) => (
        <mesh key={`l${x}`} position={[x, legH / 2, 0]} castShadow>
          <boxGeometry args={[0.013, legH, 0.022]} />
          <meshStandardMaterial color={CLAUDE_ORANGE} roughness={0.55} />
        </mesh>
      ))}
      {[-0.024, 0.024].map((x) => (
        <mesh key={`e${x}`} position={[x, by + 0.008, body.d / 2 + 0.001]}>
          <boxGeometry args={[0.01, 0.022, 0.003]} />
          <meshStandardMaterial color="#141414" roughness={0.4} />
        </mesh>
      ))}
    </group>
  )
}

export function Desk() {
  const term = useTerminalTexture()
  const logo = useLogoTexture()
  const lid = useLidTexture()
  const keys = useKeyboardTexture()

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

      {/* notebook: tela virada para o personagem, tampa com adesivos para a câmera */}
      <group position={[0, 0.728, 0.43]}>
        <RoundedBox args={[0.36, 0.014, 0.24]} radius={0.006} smoothness={3} castShadow receiveShadow>
          <meshStandardMaterial color="#3d4148" roughness={0.3} metalness={0.75} />
        </RoundedBox>
        {/* teclado e trackpad */}
        <mesh position={[0, 0.0072, 0.055]} rotation={[-Math.PI / 2, 0, Math.PI]}>
          <planeGeometry args={[0.31, 0.105]} />
          <meshStandardMaterial map={keys} roughness={0.8} emissive={ACCENT} emissiveIntensity={0.04} />
        </mesh>
        <mesh position={[0, 0.0072, -0.06]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.11, 0.07]} />
          <meshStandardMaterial color="#353940" roughness={0.25} metalness={0.6} />
        </mesh>
      </group>
      {/* dobradiça */}
      <mesh position={[0, 0.737, 0.548]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.006, 0.006, 0.3, 16]} />
        <meshStandardMaterial color="#1e2024" roughness={0.4} metalness={0.8} />
      </mesh>
      <group position={[0, 0.736, 0.55]} rotation={[0.22, 0, 0]}>
        <RoundedBox args={[0.36, 0.23, 0.009]} radius={0.004} smoothness={3} position={[0, 0.115, 0]} castShadow>
          <meshStandardMaterial color="#3d4148" roughness={0.3} metalness={0.75} />
        </RoundedBox>
        {/* tela (lado do personagem): moldura preta + brilho */}
        <mesh position={[0, 0.115, -0.0047]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[0.35, 0.22]} />
          <meshStandardMaterial color="#08090b" roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.118, -0.0049]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[0.33, 0.195]} />
          <meshBasicMaterial color="#efe4ff" toneMapped={false} />
        </mesh>
        {/* tampa: alumínio com adesivos e logo brilhando */}
        <mesh position={[0, 0.115, 0.0047]}>
          <planeGeometry args={[0.352, 0.222]} />
          <meshStandardMaterial map={lid} roughness={0.45} metalness={0.1} />
        </mesh>
        <mesh position={[0, 0.118, 0.0052]}>
          <planeGeometry args={[0.1, 0.1]} />
          <meshBasicMaterial map={logo} transparent toneMapped={false} depthWrite={false} />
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

      {/* bonequinho do Claude olhando para o Leonardo */}
      <ClaudeFigure position={[0.32, 0.72, 0.56]} rotationY={Math.atan2(-0.32, -0.5)} />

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

      {/* planta (teste: escondida) */}
      <group position={[-0.66, 0.72, 0.68]} visible={SHOW_PLANT}>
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
