import { Component, lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { gsap, reducedMotion, useLang } from '../hooks/core'

const Scene = lazy(() => import('../three/Scene'))

class NoWebGL extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

function Letters({ text, className }: { text: string; className?: string }) {
  return (
    <span className={`line ${className ?? ''}`}>
      {text.split('').map((c, i) => (
        <span key={i} className="ch">
          {c}
        </span>
      ))}
    </span>
  )
}

export function Hero({ ready }: { ready: boolean }) {
  const { t } = useLang()
  const root = useRef<HTMLElement>(null)
  const canvasWrap = useRef<HTMLDivElement>(null)
  const [role, setRole] = useState(0)
  const [active, setActive] = useState(true)

  useEffect(() => {
    const id = window.setInterval(() => setRole((r) => (r + 1) % t.hero.roles.length), 2600)
    return () => clearInterval(id)
  }, [t.hero.roles.length])

  // entrada do texto
  useLayoutEffect(() => {
    if (!ready) return
    const ctx = gsap.context(() => {
      const d = reducedMotion() ? 0 : 1
      gsap.from('.hero .ch', { yPercent: 110, duration: 1.1 * d, ease: 'power4.out', stagger: 0.035 * d, delay: 0.2 * d })
      gsap.from('.hero .fade', { y: 24, opacity: 0, duration: 1 * d, ease: 'power3.out', stagger: 0.1 * d, delay: 0.7 * d })
    }, root)
    return () => ctx.revert()
  }, [ready, t])

  // desktop: personagem fica fixo, desliza para a esquerda no "Sobre mim" e some depois
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 900px)', () => {
      const el = canvasWrap.current
      gsap.to('.hero-text', {
        opacity: 0,
        y: -80,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: '60% top', scrub: true },
      })
      gsap.fromTo(
        el,
        { xPercent: 0 },
        { xPercent: -24, ease: 'none', scrollTrigger: { trigger: '#about', start: 'top bottom', end: 'top 20%', scrub: true } },
      )
      gsap.to(el, {
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '#about',
          start: 'bottom 75%',
          end: 'bottom 25%',
          scrub: true,
          onLeave: () => setActive(false),
          onEnterBack: () => setActive(true),
        },
      })
    })
    mm.add('(max-width: 899px)', () => {
      gsap.to(canvasWrap.current, {
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: '60% top',
          end: 'bottom top',
          scrub: true,
          onLeave: () => setActive(false),
          onEnterBack: () => setActive(true),
        },
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section id="home" className="hero" ref={root}>
      <div className="hero-glow" aria-hidden />
      <div className="hero-canvas" ref={canvasWrap}>
        <NoWebGL>
          <Suspense fallback={null}>
            <Scene ready={ready} active={active} />
          </Suspense>
        </NoWebGL>
      </div>

      <div className="hero-text">
        <div className="hero-left">
          <p className="hello fade">{t.hero.hello}</p>
          <h1 className="name">
            <Letters text={t.hero.first} />
            <Letters text={t.hero.last} className="accent-name" />
          </h1>
          <p className="tagline hand fade">{t.hero.tagline}</p>
        </div>

        <div className="hero-right">
          <h2 className="pre">
            <Letters text={t.hero.pre.toUpperCase()} />
          </h2>
          <h2 className="role">
            {t.hero.roles.map((r, i) => (
              <span key={r} className={`role-word ${i === role ? 'on' : ''}`}>
                {r}
              </span>
            ))}
          </h2>
        </div>

        <div className="hero-bottom mono fade">
          <span className="pulse" /> {t.hero.hint}
          <span className="sep">/</span>
          <span className="scroll">{t.hero.scroll} ↓</span>
        </div>
      </div>
    </section>
  )
}
