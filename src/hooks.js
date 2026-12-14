import { useCallback, useEffect, useState } from 'react'

/* Theme: persists to localStorage and updates the html attribute + meta tag. */
export function useTheme() {
  const [theme, setTheme] = useState(() => {
    if (typeof document !== 'undefined' && document.documentElement.dataset.theme) {
      return document.documentElement.dataset.theme
    }
    try {
      const saved = localStorage.getItem('codenest-theme')
      if (saved) return saved
    } catch (e) {}
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: light)').matches) return 'light'
    return 'dark'
  })

  useEffect(() => {
    const root = document.documentElement
    const meta = document.querySelector('meta[name="theme-color"]')
    root.classList.add('theme-transition')
    root.dataset.theme = theme
    if (meta) meta.setAttribute('content', theme === 'light' ? '#fafafa' : '#1a1a1a')
    try { localStorage.setItem('codenest-theme', theme) } catch (e) {}
    const timer = window.setTimeout(() => root.classList.remove('theme-transition'), 500)
    return () => window.clearTimeout(timer)
  }, [theme])

  const toggle = useCallback(() => setTheme((t) => (t === 'light' ? 'dark' : 'light')), [])
  return { theme, setTheme, toggle }
}

/* Header shadow + top progress bar. */
export function useScrollState() {
  const [state, setState] = useState({ scrolled: false, progress: 0 })
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset
      const doc = document.documentElement
      const max = doc.scrollHeight - doc.clientHeight
      setState({ scrolled: y > 20, progress: max > 0 ? (y / max) * 100 : 0 })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return state
}

/* Custom cursor dot + trailing ring. */
export function useCursor() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const dot = document.getElementById('cursorDot')
    const ring = document.getElementById('cursorRing')
    if (!dot || !ring) return

    let mx = window.innerWidth / 2, my = window.innerHeight / 2, rx = mx, ry = my, frame
    const move = (e) => {
      mx = e.clientX; my = e.clientY
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`
      document.body.classList.add('has-cursor')
    }
    const loop = () => {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`
      frame = requestAnimationFrame(loop)
    }
    const selector = 'a, button, .project, .devops-card, .service-card, .filter, .chips li, input, textarea, select'
    const over = (e) => { if (e.target.closest(selector)) ring.classList.add('is-hover') }
    const out = (e) => { if (e.target.closest(selector)) ring.classList.remove('is-hover') }

    window.addEventListener('mousemove', move)
    document.addEventListener('mouseover', over)
    document.addEventListener('mouseout', out)
    frame = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', over)
      document.removeEventListener('mouseout', out)
      cancelAnimationFrame(frame)
    }
  }, [])
}

/* Reveal elements as they enter the viewport. */
export function useReveal() {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll('[data-reveal]'))
    if (!items.length) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' })
    items.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}

/* Animated stat counters. */
export function useCounters() {
  useEffect(() => {
    const counters = Array.from(document.querySelectorAll('[data-count]'))
    if (!counters.length) return
    const animate = (el) => {
      const target = Number(el.dataset.count) || 0
      const start = performance.now()
      const tick = (now) => {
        const t = Math.min((now - start) / 1500, 1)
        el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)))
        if (t < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      counters.forEach((el) => { el.textContent = el.dataset.count })
      return
    }
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        animate(entry.target)
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.5 })
    counters.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}

/* Animated skill bars. */
export function useBars() {
  useEffect(() => {
    const bars = Array.from(document.querySelectorAll('[data-bar]'))
    if (!bars.length) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      bars.forEach((bar) => { bar.style.width = `${bar.dataset.bar}%` })
      return
    }
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.style.width = `${entry.target.dataset.bar}%`
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.4 })
    bars.forEach((bar) => obs.observe(bar))
    return () => obs.disconnect()
  }, [])
}
