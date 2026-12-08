import { useEffect, useRef, useState } from 'react'
import { links, projectMedia, techStack } from '../content'
import { useLang } from '../hooks/core'
import { answer, fallback } from '../knowledge'

type Line = { kind: 'in' | 'out' | 'ok' | 'err'; text: string }

export function TerminalSection() {
  const { t, lang } = useLang()
  const tt = t.terminal
  const [lines, setLines] = useState<Line[]>([{ kind: 'ok', text: tt.welcome }])
  const [value, setValue] = useState('')
  const [hist, setHist] = useState<string[]>([])
  const [hIdx, setHIdx] = useState(-1)
  const body = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => setLines([{ kind: 'ok', text: tt.welcome }]), [lang, tt.welcome])
  useEffect(() => {
    body.current?.scrollTo({ top: body.current.scrollHeight })
  }, [lines])

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase()
    const out: Line[] = [{ kind: 'in', text: raw }]
    const say = (text: string, kind: Line['kind'] = 'out') => out.push({ kind, text })
    const open = (url: string) => {
      say(`${tt.opening} ${url}`, 'ok')
      window.open(url, '_blank', 'noopener')
    }
    switch (cmd) {
      case '':
        break
      case 'help':
      case 'ajuda':
        tt.help.forEach((h) => say(h))
        break
      case 'whoami':
        say(tt.whoami)
        break
      case 'sobre':
      case 'about':
        tt.about.forEach((a) => say(a))
        break
      case 'projetos':
      case 'projects':
      case 'ls':
        t.work.items.forEach((p, i) => say(`${String(i + 1).padStart(2, '0')}  ${p.title}  ·  ${projectMedia[p.id].tech.slice(0, 3).join(', ')}`))
        break
      case 'stack':
        say(techStack.join(', '))
        break
      case 'contato':
      case 'contact':
        say(`email     ${links.email}`)
        say(`linkedin  ${links.linkedin}`)
        say(`github    ${links.github}`)
        break
      case 'github':
        open(links.github)
        break
      case 'linkedin':
        open(links.linkedin)
        break
      case 'clear':
        setLines([])
        return
      case 'sudo contratar':
      case 'sudo hire':
      case 'sudo hire leo':
        say(`${tt.hire} ${links.email}`, 'ok')
        break
      case 'date':
        say(new Date().toLocaleString(lang === 'pt' ? 'pt-BR' : 'en-US'))
        break
      default: {
        if (cmd.startsWith('echo ')) {
          say(raw.trim().slice(5))
          break
        }
        if (cmd.startsWith('sudo')) {
          say('leo is not in the sudoers file. Try: sudo contratar', 'err')
          break
        }
        // pergunta livre: "perguntar ...", "ask ...", frase com espaço ou com "?"
        const q = cmd.replace(/^(perguntar|pergunta|ask)\s+/, '')
        if (q !== cmd || cmd.includes(' ') || cmd.includes('?')) {
          const a = answer(q, lang)
          ;(a ?? fallback[lang]).forEach((l) => say(l, a ? 'out' : 'err'))
        } else {
          const a = answer(cmd, lang)
          if (a) a.forEach((l) => say(l))
          else say(`${tt.notFound} ${cmd}. ${tt.askHint}`, 'err')
        }
      }
    }
    setLines((l) => [...l, ...out])
  }

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      run(value)
      if (value.trim()) setHist((h) => [value, ...h])
      setValue('')
      setHIdx(-1)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const i = Math.min(hist.length - 1, hIdx + 1)
      if (hist[i]) {
        setHIdx(i)
        setValue(hist[i])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const i = hIdx - 1
      setHIdx(Math.max(-1, i))
      setValue(i >= 0 ? hist[i] : '')
    }
  }

  const quick =
    lang === 'pt'
      ? ['whoami', 'projetos', 'stack', 'contato', 'sudo contratar', 'quando você se forma?']
      : ['whoami', 'projects', 'stack', 'contact', 'sudo hire', 'when do you graduate?']

  return (
    <section id="terminal" className="section">
      <h2 className="title">{tt.title}</h2>
      <p className="sub">{tt.sub}</p>
      <div className="term" onClick={() => input.current?.focus({ preventScroll: true })}>
        <div className="term-bar">
          <i />
          <i />
          <i />
          <span className="mono">leo@leoborda.dev: ~</span>
        </div>
        <div className="term-body mono" ref={body}>
          {lines.map((l, i) => (
            <div key={i} className={`tl ${l.kind}`}>
              {l.kind === 'in' && <span className="accent">➜ ~ </span>}
              {l.text}
            </div>
          ))}
          <div className="tl in">
            <span className="accent">➜ ~ </span>
            <input
              ref={input}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKey}
              aria-label="terminal"
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="off"
            />
          </div>
        </div>
      </div>
      <div className="chips quick">
        {quick.map((q) => (
          <button key={q} className="chip mono" onClick={() => run(q)}>
            {q}
          </button>
        ))}
      </div>
    </section>
  )
}
