/*
 * Avatar 3D do Leonardo (modelo gerado no Krea, esqueleto e animações do Mixamo).
 * - Typing em loop, Idle para variar e Wave no braço direito ao clicar
 * - clipe "Blink" tocado pelo AnimationMixer, animando pálpebras presas ao osso da cabeça
 * - cabeça e pescoço seguem o cursor por cima da animação
 */
import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

const URL = import.meta.env.BASE_URL + 'models/avatar.glb'

// posição dos olhos no espaço do modelo (pose de bind), medida na malha
const EYES = { y: 0.835, z: 0.077, x: [-0.052, 0.029] as const }
const LID = { w: 0.016, h: 0.0095, d: 0.008, color: '#a87253' }
export const AVATAR_SCALE = 0.86
// teste: boné preso ao osso da cabeça (false = sem boné)
const CAP = false

const RIGHT_ARM = /mixamorigRight(Shoulder|Arm|ForeArm|Hand)/

function subClip(clip: THREE.AnimationClip, name: string, keep: (track: string) => boolean) {
  return new THREE.AnimationClip(name, clip.duration, clip.tracks.filter((t) => keep(t.name)))
}

// boné ajustado à malha: mede o topo da cabeça (pose de bind) e monta copa + aba
function makeCap(mesh: THREE.SkinnedMesh, toHead: THREE.Matrix4) {
  const base = EYES.y + 0.042
  const pos = mesh.geometry.attributes.position
  const min = new THREE.Vector3(Infinity, Infinity, Infinity)
  const max = new THREE.Vector3(-Infinity, -Infinity, -Infinity)
  const v = new THREE.Vector3()
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i)
    if (v.y < base || Math.abs(v.x + 0.012) > 0.2) continue
    min.min(v)
    max.max(v)
  }
  const c = min.clone().add(max).multiplyScalar(0.5)
  const r = new THREE.Vector3((max.x - min.x) / 2 + 0.008, (max.y - base) * 0.97 + 0.006, (max.z - min.z) / 2 + 0.008)

  const root = new THREE.Group()
  root.name = 'cap'
  root.matrixAutoUpdate = false
  root.matrix.copy(toHead).multiply(mesh.matrixWorld)

  const fabric = new THREE.MeshStandardMaterial({ color: '#16171b', roughness: 0.9, side: THREE.DoubleSide })
  const accent = new THREE.MeshStandardMaterial({ color: '#7c5cff', roughness: 0.5 })

  // copa: meia esfera um pouco inclinada para trás
  const crown = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), fabric)
  crown.scale.copy(r)
  crown.position.set(c.x, base, c.z - 0.004)
  crown.rotation.x = 0.06
  crown.castShadow = true
  root.add(crown)

  // botão no topo
  const btn = new THREE.Mesh(new THREE.SphereGeometry(0.009, 12, 8), accent)
  btn.position.set(c.x, base + r.y * 0.99, c.z - 0.012)
  root.add(btn)

  // aba: meio disco achatado na frente, levemente curvado para baixo
  const brimShape = new THREE.Shape()
  const bw = r.x * 0.92
  const bl = 0.085
  brimShape.moveTo(-bw, 0)
  brimShape.bezierCurveTo(-bw, bl * 0.9, -bw * 0.45, bl, 0, bl)
  brimShape.bezierCurveTo(bw * 0.45, bl, bw, bl * 0.9, bw, 0)
  brimShape.lineTo(-bw, 0)
  const brimGeo = new THREE.ExtrudeGeometry(brimShape, { depth: 0.005, bevelEnabled: false, curveSegments: 16 })
  const bp = brimGeo.attributes.position
  for (let i = 0; i < bp.count; i++) {
    const x = bp.getX(i) / bw
    bp.setZ(i, bp.getZ(i) - x * x * 0.012) // curva das laterais
  }
  brimGeo.computeVertexNormals()
  const brim = new THREE.Mesh(brimGeo, fabric)
  brim.rotation.x = Math.PI / 2 + 0.22
  brim.position.set(0, base + 0.006, r.z * 0.9)
  brim.castShadow = true
  // boné para trás: a aba gira 180° em volta do centro da cabeça
  const brimPivot = new THREE.Group()
  brimPivot.position.set(c.x, 0, c.z)
  brimPivot.rotation.y = Math.PI
  brimPivot.add(brim)
  root.add(brimPivot)

  // faixa roxa na base da copa
  const band = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 40, 1, true), accent)
  band.scale.set(r.x * 1.005, 0.006, r.z * 1.005)
  band.position.set(c.x, base + 0.003, c.z - 0.004)
  root.add(band)
  return root
}

export function AvatarGLB(props: { position?: [number, number, number]; rotationY?: number }) {
  const { scene, animations } = useGLTF(URL)
  const wave = useRef({ until: 0, w: 0, req: false })
  const look = useRef({ x: 0, y: 0 })

  const rig = useMemo(() => {
    scene.updateMatrixWorld(true)
    let mesh: THREE.SkinnedMesh | undefined
    scene.traverse((o) => {
      if ((o as THREE.SkinnedMesh).isSkinnedMesh) {
        mesh = o as THREE.SkinnedMesh
        mesh.castShadow = true
        mesh.frustumCulled = false
      }
    })
    const head = scene.getObjectByName('mixamorigHead') as THREE.Bone
    const neck = scene.getObjectByName('mixamorigNeck') as THREE.Bone

    // pálpebras: convertidas do espaço do modelo para o espaço do osso da cabeça
    const toHead = head.matrixWorld.clone().invert()
    const headScale = new THREE.Vector3().setFromMatrixScale(head.matrixWorld)
    const lidMat = new THREE.MeshStandardMaterial({ color: LID.color, roughness: 0.7 })
    const lidGeo = new THREE.SphereGeometry(1, 20, 12)
    head.children.filter((c) => c.name.startsWith('lid')).forEach((c) => head.remove(c))
    const lids = EYES.x.map((x, i) => {
      const p = new THREE.Vector3(x, EYES.y, EYES.z)
      if (mesh) p.applyMatrix4(mesh.matrixWorld)
      p.applyMatrix4(toHead)
      const lid = new THREE.Group()
      lid.name = i === 0 ? 'lidL' : 'lidR'
      lid.position.copy(p)
      lid.scale.set(1, 0.001, 1)
      const m = new THREE.Mesh(lidGeo, lidMat)
      m.scale.set(LID.w / headScale.x, LID.h / headScale.y, LID.d / headScale.z)
      lid.add(m)
      lid.visible = false
      head.add(lid)
      return lid
    })

    head.children.filter((c) => c.name === 'cap').forEach((c) => head.remove(c))
    if (CAP && mesh) head.add(makeCap(mesh, toHead))

    const byName = (n: string) => animations.find((a) => a.name === n)!
    const typing = byName('Typing')
    return {
      head,
      neck,
      lids,
      body: subClip(typing, 'TypingBody', (t) => !RIGHT_ARM.test(t)),
      armType: subClip(typing, 'TypingArm', (t) => RIGHT_ARM.test(t)),
      armWave: subClip(byName('Wave'), 'WaveArm', (t) => RIGHT_ARM.test(t)),
    }
  }, [scene, animations])

  const mixer = useMemo(() => new THREE.AnimationMixer(scene), [scene])

  const actions = useMemo(() => {
    const body = mixer.clipAction(rig.body)
    const armType = mixer.clipAction(rig.armType)
    const armWave = mixer.clipAction(rig.armWave)
    armWave.setEffectiveTimeScale(0.8)
    return { body, armType, armWave }
  }, [mixer, rig])

  // clipe "Blink": as pálpebras descem e sobem em 0,16 s
  const blink = useMemo(() => {
    const t = [0, 0.07, 0.16]
    const v = [1, 0.001, 1, 1, 1, 1, 1, 0.001, 1]
    const clip = new THREE.AnimationClip('Blink', 0.16, [
      new THREE.VectorKeyframeTrack('lidL.scale', t, v),
      new THREE.VectorKeyframeTrack('lidR.scale', t, v),
    ])
    const a = mixer.clipAction(clip)
    a.setLoop(THREE.LoopOnce, 1)
    return a
  }, [mixer])

  useEffect(() => {
    actions.body.play()
    actions.armType.play()
    actions.armWave.setEffectiveWeight(0).play()
    const timers: number[] = []
    const loop = () => {
      blink.reset().play()
      if (Math.random() < 0.25) timers.push(window.setTimeout(() => blink.reset().play(), 260))
      timers.push(window.setTimeout(loop, 2200 + Math.random() * 3500))
    }
    timers.push(window.setTimeout(loop, 1500))
    return () => {
      timers.forEach(clearTimeout)
      mixer.stopAllAction()
    }
  }, [actions, blink, mixer])

  const q = useMemo(() => ({ e: new THREE.Euler(), q: new THREE.Quaternion() }), [])

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime
    const wv = wave.current
    if (wv.req) {
      wv.until = t + 2.2
      wv.req = false
      actions.armWave.reset().play()
    }
    wv.w += ((t < wv.until ? 1 : 0) - wv.w) * Math.min(1, dt * 6)
    actions.armWave.setEffectiveWeight(wv.w)
    actions.armType.setEffectiveWeight(1 - wv.w)
    mixer.update(Math.min(dt, 0.05))
    // fora da piscada as pálpebras somem (achatadas, viravam uma linha sobre o olho)
    for (const lid of rig.lids) lid.visible = lid.scale.y > 0.05

    // olhar para o cursor (somado à animação; menos enquanto acena)
    const k = 1 - wv.w * 0.6
    // para cima só um pouco: olhando muito para cima aparece a parte de baixo da franja
    const py = THREE.MathUtils.clamp(state.pointer.y, -1, 1)
    const lx = (py > 0 ? -py * 0.1 : -py * 0.3) * k
    const ly = THREE.MathUtils.clamp(state.pointer.x, -1, 1) * 0.5 * k + wv.w * 0.25
    const lk = Math.min(1, dt * 5)
    look.current.x += (lx - look.current.x) * lk
    look.current.y += (ly - look.current.y) * lk
    q.e.set(look.current.x * 0.5, look.current.y * 0.45, 0)
    rig.neck.quaternion.multiply(q.q.setFromEuler(q.e))
    q.e.set(look.current.x * 0.6, look.current.y * 0.55, 0)
    rig.head.quaternion.multiply(q.q.setFromEuler(q.e))
  })

  return (
    <group
      position={props.position ?? [0, 0, 0]}
      rotation={[0, props.rotationY ?? 0, 0]}
      scale={AVATAR_SCALE}
      onClick={(e) => {
        e.stopPropagation()
        wave.current.req = true
      }}
      onPointerOver={() => (document.body.style.cursor = 'pointer')}
      onPointerOut={() => (document.body.style.cursor = '')}
    >
      <primitive object={scene} />
    </group>
  )
}

useGLTF.preload(URL)
