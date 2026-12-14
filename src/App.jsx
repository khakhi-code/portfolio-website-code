import { useCallback, useEffect, useState } from 'react'
import { ALL_ITEMS } from './data'
import { useTheme, useScrollState, useCursor, useReveal, useCounters, useBars } from './hooks'
import { Preloader, Cursor, ScrollProgress, Header, Footer, Toast } from './components/Layout'
import { Hero, Marquee, About, Services, Work, DevOps, LiveSites, Skills, Process, Testimonials, CTA, Contact } from './components/Sections'
import Modal from './components/Modal'

export default function App() {
  const { theme, setTheme, toggle } = useTheme()
  const { scrolled, progress } = useScrollState()
  const [active, setActive] = useState(null)
  const [imageIndex, setImageIndex] = useState(0)
  const [toast, setToast] = useState('')

  useCursor()
  useReveal()
  useCounters()
  useBars()

  const openItem = useCallback((item) => {
    setActive(item)
    setImageIndex(0)
    document.body.classList.add('modal-open')
  }, [])

  const closeItem = useCallback(() => {
    setActive(null)
    document.body.classList.remove('modal-open')
  }, [])

  const stepItem = useCallback((dir) => {
    if (!active) return
    const pool = ALL_ITEMS.filter((i) => i.kind === active.kind)
    const idx = pool.findIndex((i) => i.id === active.id)
    setActive(pool[(idx + dir + pool.length) % pool.length])
    setImageIndex(0)
  }, [active])

  useEffect(() => {
    if (!active) return
    const onKey = (e) => {
      if (e.key === 'Escape') closeItem()
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const dir = e.key === 'ArrowLeft' ? -1 : 1
        if (e.shiftKey) stepItem(dir)
        else setImageIndex((i) => (i + dir + active.images.length) % active.images.length)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [active, closeItem, stepItem])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 4200)
    return () => window.clearTimeout(timer)
  }, [toast])

  useEffect(() => () => document.body.classList.remove('modal-open'), [])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="site-backdrop" aria-hidden="true" />
      <div className="site-frame" aria-hidden="true" />

      <Preloader />
      <Cursor />
      <ScrollProgress progress={progress} />
      <Header theme={theme} setTheme={setTheme} toggle={toggle} scrolled={scrolled} />

      <main id="main">
        <Hero />
        <Marquee />
        <About onOpen={openItem} />
        <Work onOpen={openItem} />
        <DevOps onOpen={openItem} />
        <LiveSites />
        <Services />
        <Skills />
        <Process />
        <Testimonials />
        <CTA />
        <Contact onToast={setToast} />
      </main>

      <Footer />

      {active && (
        <Modal
          item={active}
          imageIndex={imageIndex}
          setImageIndex={setImageIndex}
          onClose={closeItem}
          onStep={stepItem}
        />
      )}
      <Toast message={toast} />
    </>
  )
}
