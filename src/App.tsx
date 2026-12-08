import { useEffect, useMemo, useState } from 'react'
import { content, type Lang } from './content'
import { LangContext, useSmoothScroll } from './hooks/core'
import { Cursor, Loader, Nav } from './components/Chrome'
import { Hero } from './components/Hero'
import { About, Career, Contact, SocialRail, TechStack, WhatIDo, Work } from './components/Sections'
import { TerminalSection } from './components/Terminal'

function initialLang(): Lang {
  const saved = localStorage.getItem('lang')
  if (saved === 'pt' || saved === 'en') return saved
  return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

export default function App() {
  const [lang, setLangState] = useState<Lang>(initialLang)
  const [ready, setReady] = useState(false)
  useSmoothScroll()

  const value = useMemo(
    () => ({
      lang,
      t: content[lang],
      setLang: (l: Lang) => {
        localStorage.setItem('lang', l)
        setLangState(l)
      },
    }),
    [lang],
  )

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
  }, [lang])

  return (
    <LangContext.Provider value={value}>
      <Loader onDone={() => setReady(true)} />
      <Cursor />
      <Nav />
      <SocialRail />
      <main>
        <Hero ready={ready} />
        <About />
        <WhatIDo />
        <Career />
        <Work />
        <TechStack />
        <TerminalSection />
        <Contact />
      </main>
    </LangContext.Provider>
  )
}
