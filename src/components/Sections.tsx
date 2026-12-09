import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { links, projectMedia, techStack } from '../content'
import { gsap, reducedMotion, useLang } from '../hooks/core'
import { GitHubIcon, LinkedInIcon, MailIcon } from './Chrome'
import { TechIcon } from './TechIcon'

/* Revela elementos .reveal ao entrar na tela */
function useReveal(scope: React.RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) => {
        gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } })
      })
    }, scope)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

/* ---------- Sobre mim ---------- */
export function About() {
  const { t } = useLang()
  const root = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-text .w',
        { opacity: 0.18 },
        { opacity: 1, stagger: 0.04, ease: 'none', scrollTrigger: { trigger: '.about-text', start: 'top 78%', end: 'bottom 55%', scrub: true } },
      )
    }, root)
    return () => ctx.revert()
  }, [t])

  return (
    <section id="about" className="about" ref={root}>
      <div className="about-inner">
        <h3 className="hand about-title">{t.about.title}</h3>
        <p className="about-text">
          {t.about.text.split(' ').map((w, i) => (
            <span key={i} className="w">
              {w}{' '}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}

/* ---------- O que eu faço ---------- */
const Corners = () => (
  <>
    {['tl', 'tr', 'bl', 'br'].map((c) => (
      <svg key={c} className={`corner ${c}`} width="14" height="14" viewBox="0 0 14 14" aria-hidden>
        <path d="M1 13V1h12" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    ))}
  </>
)

export function WhatIDo() {
  const { t } = useLang()
  const root = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(0)
  useReveal(root, [t])
  const [a, b, c, d] = t.whatIDo.title
  return (
    <section id="what-i-do" className="section whatido" ref={root}>
      <h2 className="whatido-title reveal">
        <span>
          {a}
          <em className="hand">{b}</em>
        </span>
        <span>
          {c}
          <span className="accent">{d}</span>
        </span>
      </h2>
      <div className="whatido-list">
        {t.whatIDo.items.map((it, i) => (
          <article key={it.name} className={`wid-card reveal ${open === i ? 'open' : ''}`} onClick={() => setOpen(open === i ? -1 : i)}>
            <Corners />
            <h3>{it.name}</h3>
            <p className="wid-label mono">{t.whatIDo.desc}</p>
            <div className="wid-body">
              <div>
                <p className="wid-text">{it.text}</p>
                <p className="wid-label mono">{t.whatIDo.skills}</p>
                <div className="chips">
                  {it.tags.map((tg) => (
                    <span className="chip" key={tg}>
                      {tg}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <span className="wid-toggle" aria-hidden>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </span>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ---------- Carreira ---------- */
export function Career() {
  const { t } = useLang()
  const root = useRef<HTMLElement>(null)
  useReveal(root, [t])
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.career-line-fill',
        { scaleY: 0 },
        { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.career-list', start: 'top 70%', end: 'bottom 60%', scrub: true } },
      )
    }, root)
    return () => ctx.revert()
  }, [t])
  const [a, amp, b] = t.career.title
  return (
    <section id="career" className="section career" ref={root}>
      <h2 className="career-title reveal">
        {a}
        <span className="accent">{amp}</span>
        <br />
        {b}
      </h2>
      <div className="career-list">
        <div className="career-line" aria-hidden>
          <div className="career-line-fill">
            <span className="career-dot" />
          </div>
        </div>
        {t.career.items.map((it) => (
          <div className="career-row reveal" key={it.org}>
            <div className="career-who">
              <h4>{it.role}</h4>
              <p className="hand accent">{it.org}</p>
            </div>
            <p className="career-when mono">
              {it.when[0]}{' '}
              <br />
              {it.when[1]}
            </p>
            <p className="career-text">{it.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ---------- Projetos ---------- */
function Gallery({ images, alt, url, label }: { images: string[]; alt: string; url?: string; label?: string }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (images.length < 2 || reducedMotion()) return
    const id = window.setInterval(() => setI((n) => (n + 1) % images.length), 4200)
    return () => clearInterval(id)
  }, [images.length])
  return (
    <div className="shot">
      <div className="shot-frame">
        {images.map((src, n) => (
          <img key={src} src={src} alt={`${alt} ${n + 1}`} className={n === i ? 'on' : ''} loading="lazy" draggable={false} />
        ))}
        {label && <span className="shot-label mono">{label}</span>}
        {images.length > 1 && (
          <div className="thumbs">
            {images.map((src, n) => (
              <button key={src} className={n === i ? 'on' : ''} onClick={() => setI(n)} aria-label={`${alt} ${n + 1}`} />
            ))}
          </div>
        )}
        {url && (
          <a className="shot-go" href={url} target="_blank" rel="noreferrer" aria-label={alt} onClick={(e) => e.stopPropagation()}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </a>
        )}
      </div>
    </div>
  )
}

export function Work() {
  const { t } = useLang()
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [page, setPage] = useState(0)
  useReveal(root, [t])
  const items = t.work.items

  const cards = () => Array.from(track.current?.children ?? []) as HTMLElement[]
  const target = useRef<number | null>(null)
  const goTo = (n: number) => {
    const el = cards()[n]
    const tr = track.current
    if (!el || !tr) return
    const left = Math.min(el.offsetLeft - tr.offsetLeft, tr.scrollWidth - tr.clientWidth)
    target.current = left
    setPage(n)
    tr.scrollTo({ left, behavior: reducedMotion() ? 'auto' : 'smooth' })
  }
  const onScroll = () => {
    const tr = track.current
    if (!tr) return
    // durante a rolagem disparada pelas setas, mantém a página escolhida
    if (target.current !== null) {
      if (Math.abs(tr.scrollLeft - target.current) > 3) return
      target.current = null
      return
    }
    const x = tr.scrollLeft
    let best = 0
    cards().forEach((c, n) => {
      if (Math.abs(c.offsetLeft - tr.offsetLeft - x) < Math.abs(cards()[best].offsetLeft - tr.offsetLeft - x)) best = n
    })
    if (tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 4) best = items.length - 1
    setPage(best)
  }

  // arrastar com o mouse
  useEffect(() => {
    const tr = track.current
    if (!tr) return
    let down = false, sx = 0, sl = 0, moved = false
    const dn = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || (e.target as HTMLElement).closest('a, button')) return
      down = true; moved = false; sx = e.clientX; sl = tr.scrollLeft
      tr.classList.add('dragging')
    }
    const mv = (e: PointerEvent) => {
      if (!down) return
      const dx = e.clientX - sx
      if (Math.abs(dx) > 4) moved = true
      tr.scrollLeft = sl - dx
    }
    const up = () => {
      if (!down) return
      down = false
      tr.classList.remove('dragging')
      if (moved) onScroll()
    }
    tr.addEventListener('pointerdown', dn)
    window.addEventListener('pointermove', mv)
    window.addEventListener('pointerup', up)
    return () => {
      tr.removeEventListener('pointerdown', dn)
      window.removeEventListener('pointermove', mv)
      window.removeEventListener('pointerup', up)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const [a, b] = t.work.title
  return (
    <section id="work" className="section work" ref={root}>
      <div className="work-head reveal">
        <h2 className="work-title">
          {a}
          <span className="hand underline">
            {b}
            <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden>
              <path d="M3 14C60 6 140 4 297 10" fill="none" stroke="var(--accent-warm)" strokeWidth="5" strokeLinecap="round" />
            </svg>
          </span>
        </h2>
        <div className="work-arrows">
          <button onClick={() => goTo(Math.max(0, page - 1))} aria-label="Anterior" disabled={page === 0}>
            ←
          </button>
          <button onClick={() => goTo(Math.min(items.length - 1, page + 1))} aria-label="Próximo" disabled={page === items.length - 1}>
            →
          </button>
        </div>
      </div>

      <div className="work-track" ref={track} onScroll={onScroll}>
        {items.map((p, i) => {
          const m = projectMedia[p.id]
          return (
            <article key={p.id} className={`work-card ${m.featured ? 'featured' : ''}`}>
              <Gallery images={m.images} alt={p.title} url={m.url ?? m.repo} label={p.id === 'ape' ? t.work.illustration : undefined} />
              <div className="work-info">
                <div className="work-meta mono">
                  <span>{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3>{p.title}</h3>
                <p className="hand accent kind">{p.kind}</p>
                <div className="metrics">
                  {p.metrics.map((mt) => (
                    <div key={mt.v}>
                      <strong>{mt.v}</strong>
                      <span className="mono">{mt.l}</span>
                    </div>
                  ))}
                </div>
                <p className="work-text">{p.text}</p>
                {m.url && (
                  <a className="cta cta-primary" href={m.url} target="_blank" rel="noreferrer">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                      <circle cx="12" cy="12" r="9" />
                      <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
                    </svg>
                    {t.work.visit}
                    <span className="cta-arrow">↗</span>
                  </a>
                )}
                {m.repo && (
                  <a className="cta cta-ghost" href={m.repo} target="_blank" rel="noreferrer">
                    <GitHubIcon size={16} />
                    {t.work.repo}
                    <span className="cta-arrow">↗</span>
                  </a>
                )}
                <div className="work-tech">
                  <p className="mono">{t.work.tech}</p>
                  <ul>
                    {m.tech.map((tc) => (
                      <li key={tc}>
                        <TechIcon name={tc} size={26} color />
                        <span>{tc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      <div className="dots">
        {items.map((p, i) => (
          <button key={p.id} className={i === page ? 'on' : ''} onClick={() => goTo(i)} aria-label={p.title} />
        ))}
      </div>
    </section>
  )
}

/* ---------- Tecnologias ---------- */
export function TechStack() {
  const { t } = useLang()
  const root = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.tech-item', {
        y: 30,
        opacity: 0,
        scale: 0.8,
        duration: 0.7,
        ease: 'back.out(1.7)',
        stagger: { each: 0.035, from: 'center' },
        scrollTrigger: { trigger: '.tech-grid', start: 'top 85%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section id="stack" className="section tech" ref={root}>
      <h2 className="tech-title">{t.tech.title}</h2>
      <p className="hand accent tech-sub">{t.tech.sub}</p>
      <ul className="tech-grid">
        {techStack.map((n) => (
          <li className="tech-item" key={n}>
            <span className="tech-ball">
              <span className="mono-ic">
                <TechIcon name={n} size={26} />
              </span>
              <span className="color-ic">
                <TechIcon name={n} size={26} color />
              </span>
            </span>
            <span className="mono">{n}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

/* ---------- Contato ---------- */
export function Contact() {
  const { t } = useLang()
  const root = useRef<HTMLElement>(null)
  useReveal(root, [t])
  return (
    <section id="contact" className="section contact" ref={root}>
      <h2 className="contact-title reveal">{t.contact.title}</h2>
      <div className="contact-grid reveal">
        <div>
          <p className="label mono">{t.contact.email}</p>
          <a className="big-link" href={`mailto:${links.email}`}>
            {links.email}
          </a>
          <p className="label mono">{t.contact.edu}</p>
          <p className="big-link">{t.contact.eduText}</p>
          <p className="label mono">{t.contact.cv}</p>
          <a
            className="cv-button"
            href={t.contact.cvFile}
            download
            onClick={() =>
              window.goatcounter?.count?.({ path: t.contact.cvEvent, title: t.contact.cvButton, event: true })
            }
          >
            {t.contact.cvButton} <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div>
          <p className="label mono">{t.contact.social}</p>
          <a className="social-link" href={links.github} target="_blank" rel="noreferrer">
            GitHub <span>↗</span>
          </a>
          <a className="social-link" href={links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <span>↗</span>
          </a>
          <a className="social-link" href={`mailto:${links.email}`}>
            Email <span>↗</span>
          </a>
        </div>
        <div className="made-by">
          <p className="hand">
            {t.contact.madeBy[0]}
            <br />
            <span className="accent">{t.contact.madeBy[1]}</span>
          </p>
          <p className="mono muted">© {new Date().getFullYear()}</p>
        </div>
      </div>
    </section>
  )
}

/* ---------- Ícones sociais fixos à esquerda ---------- */
export function SocialRail() {
  return (
    <aside className="social-rail">
      <a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
        <GitHubIcon size={22} />
      </a>
      <a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
        <LinkedInIcon size={22} />
      </a>
      <a href={`mailto:${links.email}`} aria-label="Email">
        <MailIcon size={22} />
      </a>
    </aside>
  )
}
