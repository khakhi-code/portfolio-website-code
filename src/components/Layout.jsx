import { useEffect, useState } from 'react'

const NAV = [
  ['About', '#about'], ['Work', '#work'], ['Cloud', '#devops'], ['Live', '#live'],
  ['Services', '#services'], ['Skills', '#skills'], ['Contact', '#contact'],
]
const MOBILE_NAV = [['01', 'Home', '#home'], ...NAV.map(([label, href], i) => [String(i + 2).padStart(2, '0'), label, href])]

export function Preloader() {
  const [done, setDone] = useState(false)
  useEffect(() => {
    const a = window.setTimeout(() => setDone(true), 700)
    const b = window.setTimeout(() => setDone(true), 3000)
    return () => { clearTimeout(a); clearTimeout(b) }
  }, [])
  return (
    <div className={`preloader${done ? ' is-done' : ''}`} aria-hidden="true">
      <div className="preloader__inner">
        <div className="preloader__logo"><img src="/assets/logo-mark.png" alt="" /> CodeNest<span>.</span></div>
        <div className="preloader__bar"><i /></div>
        <p className="preloader__tag">Building something great…</p>
      </div>
    </div>
  )
}

export function Cursor() {
  return (
    <>
      <div className="cursor" id="cursorDot" aria-hidden="true" />
      <div className="cursor-ring" id="cursorRing" aria-hidden="true" />
    </>
  )
}

export function ScrollProgress({ progress }) {
  return <div className="scroll-progress" id="scrollProgress" style={{ width: `${progress}%` }} aria-hidden="true" />
}

function ThemeButton({ theme, toggle }) {
  return (
    <button className="theme-toggle" id="themeToggle" type="button" onClick={toggle}
      aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
      title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}>
      <svg className="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4.2" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      <svg className="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z" />
      </svg>
    </button>
  )
}

export function Header({ theme, setTheme, toggle, scrolled }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const sections = ['home', 'about', 'services', 'work', 'live', 'devops', 'skills', 'contact']
      .map((id) => document.getElementById(id)).filter(Boolean)
    if (!sections.length) return
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(`#${entry.target.id}`)
      })
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 })
    sections.forEach((s) => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    const onResize = () => { if (window.innerWidth > 900) setOpen(false) }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize) }
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`} id="siteHeader">
        <nav className="nav container" aria-label="Primary">
          <a href="#home" className="logo" aria-label="CodeNest — home" onClick={() => setOpen(false)}>
            <img src="/assets/logo-mark.png" alt="" /><span>CodeNest</span><b>.</b>
          </a>
          <ul className="nav__links" id="navLinks">
            {NAV.map(([label, href]) => (
              <li key={href}><a href={href} className={active === href ? 'is-active' : ''}>{label}</a></li>
            ))}
          </ul>
          <div className="nav__actions">
            <ThemeButton theme={theme} toggle={toggle} />
            <a href="#contact" className="btn btn--sm btn--primary">Hire Me
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </a>
            <button className={`nav__toggle${open ? ' is-open' : ''}`} type="button" id="navToggle"
              aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobileMenu"
              onClick={() => setOpen((v) => !v)}>
              <span /><span />
            </button>
          </div>
        </nav>
      </header>

      <div className={`mobile-menu${open ? ' is-open' : ''}`} id="mobileMenu" aria-hidden={!open}>
        <nav className="mobile-menu__nav" aria-label="Mobile">
          {MOBILE_NAV.map(([num, label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}><span>{num}</span>{label}</a>
          ))}
        </nav>
        <div className="menu-appearance">
          <span>Appearance</span>
          <div className="theme-options" role="group" aria-label="Choose colour theme">
            <button type="button" data-theme-set="light" className={theme === 'light' ? 'is-active' : ''} onClick={() => setTheme('light')}>☀ Light</button>
            <button type="button" data-theme-set="dark" className={theme === 'dark' ? 'is-active' : ''} onClick={() => setTheme('dark')}>☾ Dark</button>
          </div>
        </div>
        <div className="mobile-menu__foot">
          <p>Available for freelance projects worldwide</p>
          <a href="mailto:haseeb6050589@gmail.com">haseeb6050589@gmail.com</a>
        </div>
      </div>
    </>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <a href="#home" className="logo"><img src="/assets/logo-mark.png" alt="" /><span>CodeNest</span><b>.</b></a>
          <p>Web development, commerce platforms and cloud infrastructure —<br />designed, built and deployed with care.</p>
          <a href="#home" className="footer__back">Back to top
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
          </a>
        </div>
        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} CodeNest. All rights reserved.</p>
          <div className="footer__links">
            <a href="#about">About</a><a href="#work">Work</a><a href="#devops">Cloud</a><a href="#contact">Contact</a>
          </div>
          <p className="footer__note">Designed &amp; built with care.</p>
        </div>
      </div>
    </footer>
  )
}

export function Toast({ message }) {
  return (
    <div className={`toast${message ? ' is-show' : ''}`} id="toast" role="status" aria-live="polite">
      <span className="toast__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M20 6 9 17l-5-5" /></svg>
      </span>
      <span id="toastMessage">{message || 'Message sent — thank you!'}</span>
    </div>
  )
}
