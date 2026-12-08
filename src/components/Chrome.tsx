import { useEffect, useRef, useState } from 'react'
import { links } from '../content'
import { gsap, reducedMotion, scrollToHash, useLang } from '../hooks/core'

export function Loader({ onDone }: { onDone: () => void }) {
  const { t } = useLang()
  const [pct, setPct] = useState(0)
  const [gone, setGone] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dur = reducedMotion() ? 200 : 1500
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur)
      setPct(Math.round((1 - Math.pow(1 - p, 3)) * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else {
        onDone()
        gsap.to(ref.current, {
          yPercent: -100,
          duration: reducedMotion() ? 0 : 0.9,
          ease: 'power4.inOut',
          delay: 0.15,
          onComplete: () => setGone(true),
        })
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (gone) return null
  const stage = pct >= 100 ? t.loader.length - 1 : Math.min(t.loader.length - 2, Math.floor(pct / 34))
  return (
    <div className="loader" ref={ref} aria-hidden>
      <div className="loader-lines mono">
        {t.loader.slice(0, stage + 1).map((l, i) => (
          <div key={l}>
            <span className="accent">{i === stage && pct < 100 ? '›' : '✔'}</span> {l}
          </div>
        ))}
      </div>
      <div className="loader-pct">{pct}</div>
      <div className="loader-bar" style={{ transform: `scaleX(${pct / 100})` }} />
    </div>
  )
}

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const pos = { x: -100, y: -100 }
    const cur = { x: -100, y: -100 }
    const move = (e: PointerEvent) => {
      pos.x = e.clientX
      pos.y = e.clientY
      const el = e.target as HTMLElement
      dot.current?.classList.toggle('big', !!el.closest('a, button, input, .card'))
    }
    let raf = 0
    const loop = () => {
      cur.x += (pos.x - cur.x) * 0.2
      cur.y += (pos.y - cur.y) * 0.2
      if (dot.current) dot.current.style.transform = `translate(${cur.x}px, ${cur.y}px)`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('pointermove', move)
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('pointermove', move)
      cancelAnimationFrame(raf)
    }
  }, [])
  return <div className="cursor" ref={dot} aria-hidden />
}

const GitHubIcon = ({ size = 18 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden>
    <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.7-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
  </svg>
)
const LinkedInIcon = ({ size = 18 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden>
    <path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.5V9h3.6v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0Z" />
  </svg>
)
const MailIcon = ({ size = 18 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
)
export { GitHubIcon, LinkedInIcon, MailIcon }

export function Nav() {
  const { t, lang, setLang } = useLang()
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || 'dark')
  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    localStorage.setItem('theme', next)
    setTheme(next)
  }
  const go = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    scrollToHash(e.currentTarget.getAttribute('href')!)
  }
  const items: [string, string][] = [
    ['#about', t.nav.about],
    ['#what-i-do', t.nav.whatIDo],
    ['#career', t.nav.career],
    ['#work', t.nav.work],
    ['#contact', t.nav.contact],
  ]
  return (
    <header className="nav">
      <a href="#home" className="logo" onClick={go}>
        LB<span className="accent">.</span>
      </a>
      <nav>
        <ul>
          {items.map(([h, l]) => (
            <li key={h}>
              <a href={h} onClick={go} className="nav-link">
                <span data-text={l}>{l}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="nav-right">
        <div className="lang" role="group" aria-label={t.ui.lang}>
          {(['pt', 'en'] as const).map((l) => (
            <button key={l} className={l === lang ? 'on' : ''} onClick={() => setLang(l)}>
              {l.toUpperCase()}
            </button>
          ))}
        </div>
        <button className="icon-btn" onClick={toggleTheme} aria-label={t.ui.theme}>
          {theme === 'dark' ? (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <circle cx="12" cy="12" r="4.5" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
            </svg>
          )}
        </button>
        <a className="icon-btn" href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
          <GitHubIcon />
        </a>
        <a className="icon-btn" href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <LinkedInIcon />
        </a>
      </div>
    </header>
  )
}
