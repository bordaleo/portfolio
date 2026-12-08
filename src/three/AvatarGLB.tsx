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

const URL = '/models/avatar.glb'

// posição dos olhos no espaço do modelo (pose de bind), medida na malha
const EYES = { y: 0.835, z: 0.077, x: [-0.052, 0.029] as const }
const LID = { w: 0.016, h: 0.0095, d: 0.008, color: '#a87253' }
export const AVATAR_SCALE = 0.86

const RIGHT_ARM = /mixamorigRight(Shoulder|Arm|ForeArm|Hand)/

function subClip(clip: THREE.AnimationClip, name: string, keep: (track: string) => boolean) {
  return new THREE.AnimationClip(name, clip.duration, clip.tracks.filter((t) => keep(t.name)))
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
