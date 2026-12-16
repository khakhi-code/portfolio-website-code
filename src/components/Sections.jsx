import { Fragment, useEffect, useRef, useState } from 'react'
import { PROJECTS, DEVOPS, LIVE_SITES } from '../data'
import { Socials } from './Brand'

const ARROW = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg>

/* ---------------- Hero ---------------- */
export function Hero() {
  const words = ['& Engineer.', '& Designer.', '& Developer.', '& Consultant.']
  const [index, setIndex] = useState(0)
  const [out, setOut] = useState(false)

  useEffect(() => {
    const id = setInterval(() => {
      setOut(true)
      setTimeout(() => { setIndex((i) => (i + 1) % words.length); setOut(false) }, 330)
    }, 2800)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="hero" id="home">
      <div className="hero__glow hero__glow--1" aria-hidden="true" />
      <div className="hero__glow hero__glow--2" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__content">
          <h1 className="hero__title" data-reveal style={{ '--d': '.05s' }}>
            <span className="hero__hi">Hi, I am</span>
            <span className="hero__name">Haseeb Saleem</span>
            <span className="hero__founder">the founder of CodeNest</span>
            <span className="hero__role">Web Developer{' '}
              <span className={`grad-text rotator${out ? ' is-out' : ''}`} id="rotator">{words[index]}</span>
            </span>
          </h1>

          <div className="hero__meta" data-reveal style={{ '--d': '.1s' }}>
            <Socials />
            <span className="hero__scroll"><span className="hero__scroll-line" aria-hidden="true" />Scroll to explore</span>
          </div>

          <div className="hero__cta" data-reveal style={{ '--d': '.18s' }}>
            <a href="#contact" className="btn btn--primary">Hire Me
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </a>
            <a href="#work" className="btn btn--ghost">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 5h16v14H4z" /><path d="m4 6 8 6 8-6" /></svg>
              View My Work
            </a>
          </div>

          <div className="hero__stats" data-reveal style={{ '--d': '.28s' }}>
            <div><strong>3<span className="stat-plus">+</span></strong><span>Years Experience</span></div>
            <div><strong>20<span className="stat-plus">+</span></strong><span>Projects Done</span></div>
            <div><strong>34<span className="stat-plus">+</span></strong><span>Happy Clients</span></div>
          </div>
        </div>

        <div className="hero__visual" data-reveal style={{ '--d': '.15s' }}>
          <div className="portrait">
            <div className="portrait__glow" aria-hidden="true" />
            <div className="portrait__frame">
              <img src="/assets/profile.jpg" alt="Haseeb Saleem, founder of CodeNest, in a formal black suit and tie" width="512" height="512" fetchpriority="high" decoding="async" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Marquee ---------------- */
export function Marquee() {
  const items = ['Django', 'Next.js', 'Vue.js', 'React', 'TypeScript', 'AWS', 'Terraform', 'Kubernetes']
  const row = (
    <>
      {items.map((i) => <Fragment key={i}><span>{i}</span><i>✦</i></Fragment>)}
    </>
  )
  return <div className="marquee" aria-hidden="true"><div className="marquee__track">{row}{row}</div></div>
}

/* ---------------- About ---------------- */
export function About({ onOpen }) {
  const pics = [
    { id: 'mehraya', src: '/assets/projects/mehraya.jpg', alt: 'Mehraya fashion e-commerce storefront homepage' },
    { id: 'nick-wayde', src: '/assets/projects/nick-wayde.jpg', alt: 'Nick Wayde Designs renovation studio website homepage' },
    { id: 'studify', src: '/assets/projects/studify.jpg', alt: 'The Studify learning platform website homepage' },
    { id: 'autolab', src: '/assets/projects/autolab.jpg', alt: 'Autolab Sales and Service automotive website homepage' },
    { id: 'hilma', src: '/assets/projects/hilma.jpg', alt: 'Hilma Biocare supplement brand website homepage' },
    { id: 'timeortaste', src: '/assets/projects/timeortaste.jpg', alt: 'TimeorTaste recipe blog homepage' },
  ]
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const last = useRef(0)

  const change = (dir) => {
    const now = Date.now()
    if (now - last.current < 420) return
    last.current = now
    setIndex((v) => (v + dir + pics.length) % pics.length)
  }

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => setIndex((v) => (v + 1) % pics.length), 2600)
    return () => clearInterval(id)
  }, [paused, pics.length])

  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="about__grid">
          <div className="about__visual" data-reveal>
            <div className="about__image" role="button" tabIndex={0}
              aria-label={`Open the ${pics[index].alt} project gallery`}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect()
                const rel = (e.clientY - r.top) / r.height
                if (rel < 0.4) change(-1)
                else if (rel > 0.6) change(1)
              }}
              onClick={(e) => {
                if (e.target.closest('.about__image-dots')) return
                const project = PROJECTS.find((p) => p.id === pics[index].id)
                if (project && onOpen) onOpen(project)
              }}
              onKeyDown={(e) => {
                if (e.key !== 'Enter' && e.key !== ' ') return
                e.preventDefault()
                const project = PROJECTS.find((p) => p.id === pics[index].id)
                if (project && onOpen) onOpen(project)
              }}>
              <img key={pics[index].src} src={pics[index].src} alt={pics[index].alt} loading="lazy" decoding="async" />
              <span className="about__image-hint">Hover above / below to explore</span>
              <span className="about__image-open">View project <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg></span>
              <div className="about__image-dots">
                {pics.map((p, n) => (
                  <button key={p.src} type="button" className={n === index ? 'is-active' : ''}
                    aria-label={`Show project ${n + 1}`} onClick={() => setIndex(n)} />
                ))}
              </div>
            </div>
            <div className="about__experience"><strong>3+</strong><span>Years of hands-on<br />design &amp; engineering</span></div>
          </div>
          <div className="about__content">
            <span className="section-label" data-reveal><i />About me</span>
            <h2 className="section-title" data-reveal style={{ '--d': '.05s' }}>An engineer's rigour,<br />a designer's eye.</h2>
            <p data-reveal style={{ '--d': '.1s' }}>I'm Haseeb Saleem, founder of CodeNest — a freelance full-stack web developer who believes great digital products are equal parts <em>craft</em> and <em>engineering</em>. I build Django, Next.js and Vue applications and e-commerce stores, then deploy them on production-grade AWS infrastructure.</p>
            <p data-reveal style={{ '--d': '.14s' }}>From the first wireframe to the final deployment, I care about the details that make a product feel effortless — thoughtful interfaces, clean APIs, fast load times and infrastructure that stays healthy under real traffic.</p>
            <ul className="about__list" data-reveal style={{ '--d': '.18s' }}>
              <li><span aria-hidden="true">✦</span> Full-stack Django &amp; Python builds</li>
              <li><span aria-hidden="true">✦</span> Next.js &amp; Vue frontends</li>
              <li><span aria-hidden="true">✦</span> Conversion-focused e-commerce</li>
              <li><span aria-hidden="true">✦</span> AWS Cloud &amp; DevOps pipelines</li>
            </ul>
            <div className="stats" data-reveal style={{ '--d': '.22s' }}>
              <div className="stat"><strong><span data-count="20">0</span><span className="stat-plus">+</span></strong><span>Projects</span></div>
              <div className="stat"><strong><span data-count="34">0</span><span className="stat-plus">+</span></strong><span>Positive reviews</span></div>
              <div className="stat"><strong><span data-count="5">0</span>.0</strong><span>Rating</span></div>
              <div className="stat"><strong><span data-count="3">0</span><span className="stat-plus">+</span></strong><span>Years exp.</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Services ---------------- */
const SERVICES = [
  { icon: 'M12 19l7-7 3 3-7 7-3-3z M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z M2 2l7.586 7.586', extra: 'M16 16a2 2 0 1 1 0-4 2 2 0 0 1 0 4z', title: 'Product Design', text: 'Modern, editorial interfaces designed around your brand, your audience and your goals.' },
  { icon: 'm8 6-6 6 6 6M16 6l6 6-6 6M14 4l-4 16', title: 'Full-Stack Development', text: 'Production-ready applications with Django, Next.js, Vue and clean, maintainable APIs.' },
  { icon: 'M4 7h16M4 12h16M4 17h10', extra: 'M18.5 14.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z', title: 'Commerce Platforms', text: 'Custom storefronts with smart catalogues, secure checkout and API-driven backends that scale.' },
  { icon: 'M6 6h15l-1.5 9h-12L5 3H2', extra: 'M9 18a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM18 18a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z', title: 'E-Commerce Engineering', text: 'Stores that are simple to browse, easy to buy from and built to grow with your business.' },
  { icon: 'M3 3h18v18H3zM3 9h18M9 21V9', title: 'UI / UX & Prototyping', text: 'Wireframes, user flows and clickable prototypes that validate ideas before a line of code is written.' },
  { icon: 'M4 18h16M6 18V9l6-4 6 4v9M10 18v-5h4v5M3 21h18', title: 'Cloud & DevOps', text: 'AWS infrastructure, CI/CD pipelines, Kubernetes and observability stacks — automated and monitored.' },
]

export function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section-head">
          <div><span className="section-label" data-reveal><i />Services</span><h2 className="section-title" data-reveal style={{ '--d': '.05s' }}>What I can do for you</h2></div>
          <p className="section-head__text" data-reveal style={{ '--d': '.1s' }}>End-to-end delivery — from product strategy and interface design to full-stack engineering and cloud deployment.</p>
        </div>
        <div className="services__grid">
          {SERVICES.map((s, i) => (
            <article className="service-card" data-reveal key={s.title} style={{ '--d': `${i * 0.05}s` }}>
              <span className="service-card__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d={s.icon} />{s.extra && <path d={s.extra} />}</svg>
              </span>
              <h3>{s.title}</h3><p>{s.text}</p>
              <span className="service-card__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Work ---------------- */
const FILTERS = [
  ['all', 'All'], ['ecommerce', 'E-Commerce'], ['business', 'Business'], ['platform', 'Platforms'], ['cms', 'CMS'],
]

function WorkCard({ item, onOpen, className = 'project', delay = 0 }) {
  return (
    <article className={className} data-id={item.id} style={{ animationDelay: `${delay}s` }}>
      <div className="work-card__media">
        <img src={item.image} alt={item.alt} loading="lazy" />
        <span className="work-card__cat">{item.category}</span>
      </div>
      <div className="work-card__body">
        <div><h3>{item.title}</h3><ul className="work-card__tags">{item.tags.slice(0, 2).map((t) => <li key={t}>{t}</li>)}</ul></div>
        <span className="work-card__arrow" aria-hidden="true">{ARROW}</span>
      </div>
      <button className="project__hit" type="button" aria-label={`View ${item.title} gallery`} onClick={() => onOpen(item)} />
    </article>
  )
}

export function Work({ onOpen }) {
  const [filter, setFilter] = useState('all')
  const visible = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.cats.includes(filter))
  return (
    <section className="section work" id="work">
      <div className="container">
        <div className="section-head">
          <div><span className="section-label" data-reveal><i />Selected work</span><h2 className="section-title" data-reveal style={{ '--d': '.05s' }}>Projects I'm proud of</h2></div>
          <p className="section-head__text" data-reveal style={{ '--d': '.1s' }}>A selection of platforms built for clients across fashion, services, food, education and commerce. Open any project to browse its full gallery.</p>
        </div>
        <div className="filters" id="filters" role="tablist" aria-label="Filter projects" data-reveal>
          {FILTERS.map(([key, label]) => {
            const count = key === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.cats.includes(key)).length
            return <button key={key} className={`filter${filter === key ? ' is-active' : ''}`} data-filter={key} role="tab"
              aria-selected={filter === key} onClick={() => setFilter(key)}>{label} <span>{count}</span></button>
          })}
        </div>
        <div className="projects" id="projects">
          {visible.map((item, i) => <WorkCard key={item.id} item={item} onOpen={onOpen} delay={i * 0.04} />)}
        </div>
      </div>
    </section>
  )
}

/* ---------------- DevOps ---------------- */
export function DevOps({ onOpen }) {
  return (
    <section className="section devops" id="devops">
      <div className="container">
        <div className="section-head">
          <div><span className="section-label" data-reveal><i />Cloud &amp; DevOps</span><h2 className="section-title" data-reveal style={{ '--d': '.05s' }}>Infrastructure built to scale</h2></div>
          <p className="section-head__text" data-reveal style={{ '--d': '.1s' }}>Beyond the interface — production-grade AWS architecture, automated pipelines and full observability. Six cloud projects, documented and ready to deploy.</p>
        </div>
        <div className="devops__grid" id="devopsGrid">
          {DEVOPS.map((item) => <WorkCard key={item.id} item={item} onOpen={onOpen} className="devops-card" />)}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Live websites ---------------- */
export function LiveSites() {
  return (
    <section className="section live" id="live">
      <div className="container">
        <div className="section-head">
          <div><span className="section-label" data-reveal><i />Live websites</span><h2 className="section-title" data-reveal style={{ '--d': '.05s' }}>Built, launched &amp; live</h2></div>
          <p className="section-head__text" data-reveal style={{ '--d': '.1s' }}>A few more projects that are out in the world right now. Have a look at what I built.</p>
        </div>
        <div className="live__grid">
          {LIVE_SITES.map((site, i) => (
            <article className="live-card" key={site.url} style={{ '--hue': site.hue }} data-reveal>
              {site.image ? (
                <div className="live-card__media">
                  <img src={site.image} alt={`${site.name} live website homepage screenshot`} loading="lazy" decoding="async" />
                  <span className="live-card__status live-card__status--over"><i aria-hidden="true" /> Live</span>
                </div>
              ) : (
                <div className="live-card__top">
                  <span className="live-card__letter">{site.letter}</span>
                  <span className="live-card__status"><i aria-hidden="true" /> Live</span>
                </div>
              )}
              <div className="live-card__body">
                <span className="live-card__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3>{site.name}</h3>
                <p>{site.note}</p>
                <a className="live-card__link" href={site.url} target="_blank" rel="noopener">
                  Check my work
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Skills ---------------- */
const SKILLS = [
  ['Design', ['Figma', 'UI Design', 'UX Flows', 'Wireframing', 'Prototyping', 'Design Systems', 'Responsive Layouts']],
  ['Frontend', ['React', 'Next.js', 'Vue.js', 'Nuxt', 'TypeScript', 'JavaScript', 'Tailwind', 'GSAP']],
  ['Backend & Data', ['Django', 'Python', 'Node.js', 'PostgreSQL', 'REST APIs', 'Redis', 'Payments']],
  ['Cloud & DevOps', ['AWS', 'Terraform', 'Docker', 'Kubernetes', 'CI/CD', 'Prometheus', 'Grafana', 'GitHub']],
]
const BARS = [
  ['Python & Django', 94], ['React, Next.js & Vue', 92], ['E-Commerce Platforms', 90], ['AWS & DevOps', 88],
]

export function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="container">
        <div className="section-head">
          <div><span className="section-label" data-reveal><i />Toolkit</span><h2 className="section-title" data-reveal style={{ '--d': '.05s' }}>Skills &amp; expertise</h2></div>
          <p className="section-head__text" data-reveal style={{ '--d': '.1s' }}>The languages, frameworks and platforms I use every day to design, build and ship serious products.</p>
        </div>
        <div className="skills__grid">
          {SKILLS.map(([title, chips], i) => (
            <div className="skill-block" data-reveal key={title} style={{ '--d': `${i * 0.05}s` }}>
              <h3>{title}</h3><ul className="chips">{chips.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
          ))}
        </div>
        <div className="skill-bars">
          {BARS.map(([label, value], i) => (
            <div className="skill-bar" data-reveal key={label} style={{ '--d': `${i * 0.05}s` }}>
              <div className="skill-bar__head"><span>{label}</span><span>{value}%</span></div>
              <div className="skill-bar__track"><i data-bar={value} /></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- Process / Testimonials / CTA ---------------- */
const PROCESS = [
  ['01', 'Discover', 'We talk goals, audience and scope. I learn what success looks like for your project.'],
  ['02', 'Design', 'Wireframes evolve into polished, on-brand designs you can review and refine.'],
  ['03', 'Build', 'I engineer a fast, responsive product with clean code and thoughtful interactions.'],
  ['04', 'Deploy', 'Infrastructure, monitoring and CI/CD — plus support long after you go live.'],
]

export function Process() {
  return (
    <section className="section process" id="process">
      <div className="container">
        <div className="section-head">
          <div><span className="section-label" data-reveal><i />How I work</span><h2 className="section-title" data-reveal style={{ '--d': '.05s' }}>A simple, proven process</h2></div>
          <p className="section-head__text" data-reveal style={{ '--d': '.1s' }}>Clear steps, regular updates and no surprises — from first call to launch day.</p>
        </div>
        <div className="process__grid">
          {PROCESS.map(([num, title, text], i) => (
            <article className="process-card" data-reveal key={num} style={{ '--d': `${i * 0.06}s` }}>
              <span className="process-card__num">{num}</span><h3>{title}</h3><p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const FEEDBACK = [
  ['WA', 'Web_Agency_55', 'Kwork · WordPress project', 'Great experience! The seller handled everything with skill and professionalism, finishing the task in less time than expected.'],
  ['FA', 'faridulahasanshourav', 'Kwork · Video editing', "It's a solid positive review for Haseeb for his excellent delivery and his attempt to make the video look professional… I decided to give him a solid 5-star!"],
  ['AL', 'alejandrojenairo', 'Kwork · Quiz platform', 'Delivered the quiz as requested and everything worked as needed. Appreciate the effort and responsiveness throughout the project.'],
  ['AG', 'arthur_george2', 'Fiverr · 5.0 · United Kingdom', 'Absolutely amazing experience! A clear and well-structured guide for installing packages on Ubuntu. Everything was easy to follow, and the delivery was super fast.'],
  ['AB', 'alex_brown243', 'Fiverr · 5.0 · United States', "Great work by Code Nest! Clean, fast, and I'll definitely work with him again."],
  ['RD', 'rudolphdan332', 'Kwork · Video ads', 'Nice job. He created good videos and finished my project exactly the way I wanted.'],
]

export function Testimonials() {
  return (
    <section className="section testimonials" id="testimonials">
      <div className="container">
        <div className="section-head">
          <div><span className="section-label" data-reveal><i />Real feedback</span><h2 className="section-title" data-reveal style={{ '--d': '.05s' }}>What clients actually said</h2></div>
          <p className="section-head__text" data-reveal style={{ '--d': '.1s' }}>Verified reviews from Kwork, Fiverr and Upwork — honest words from real projects.</p>
        </div>
        <div className="testimonials__marquee">
          <div className="testimonials__track">
            {[0, 1].map((group) => (
              <div className="testimonials__group" key={group}>
                {FEEDBACK.map(([avatar, name, meta, quote]) => (
                  <figure className="testimonial" key={`${group}-${name}`}>
                    <div className="testimonial__stars" aria-label="5 out of 5 stars">★★★★★</div>
                    <blockquote>“{quote}”</blockquote>
                    <figcaption><span className="avatar" aria-hidden="true">{avatar}</span><span><strong>{name}</strong><small>{meta}</small></span></figcaption>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function CTA() {
  return (
    <section className="cta">
      <div className="container">
        <div className="cta__panel" data-reveal>
          <div className="cta__glow" aria-hidden="true" />
          <span className="section-label section-label--center"><i />Let's build something</span>
          <h2>Have a project<br />in mind?</h2>
          <p>Tell me about it. I'll get back to you within 24 hours with ideas and next steps.</p>
          <div className="cta__actions">
            <a href="#contact" className="btn btn--primary btn--lg">Start a project
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </a>
            <a href="mailto:haseeb6050589@gmail.com" className="btn btn--ghost btn--lg">haseeb6050589@gmail.com</a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- Contact (posts to /api/contact) ---------------- */
export function Contact({ onToast }) {
  const [form, setForm] = useState({ name: '', email: '', subject: 'Web application', message: '' })
  const [errors, setErrors] = useState({})
  const [sending, setSending] = useState(false)

  const change = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    setErrors((old) => ({ ...old, [name]: '' }))
  }

  const submit = async (e) => {
    e.preventDefault()
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) next.email = 'Please enter a valid email address.'
    if (form.message.trim().length < 10) next.message = 'Tell me a little more (at least 10 characters).'
    setErrors(next)
    if (Object.keys(next).length) return

    setSending(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.ok) throw new Error(data.error || 'Could not send your message.')
      setForm({ name: '', email: '', subject: 'Web application', message: '' })
      onToast("Message sent — thanks! I'll reply within 24 hours.")
    } catch (err) {
      onToast('Could not send — please email haseeb6050589@gmail.com directly.')
      setErrors({ submit: err.message })
    } finally {
      setSending(false)
    }
  }

  const fieldClass = (name) => `field${errors[name] ? ' is-invalid' : ''}`

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <div className="contact__grid">
          <div className="contact__info">
            <span className="section-label" data-reveal><i />Contact</span>
            <h2 className="section-title" data-reveal style={{ '--d': '.05s' }}>Let's talk about<br />your next project.</h2>
            <p data-reveal style={{ '--d': '.1s' }}>Whether you need a brand-new platform, a redesign, an e-commerce store or cloud infrastructure, I'd love to hear about it. Available for freelance projects worldwide.</p>
            <ul className="contact__details" data-reveal style={{ '--d': '.15s' }}>
              <li><span className="contact__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg></span><span><small>Email</small><a href="mailto:haseeb6050589@gmail.com">haseeb6050589@gmail.com</a></span></li>
              <li><span className="contact__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z" /></svg></span><span><small>Phone / WhatsApp</small><a href="https://wa.me/923286050589" target="_blank" rel="noopener">+92 328 6050589</a></span></li>
              <li><span className="contact__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z" /><circle cx="12" cy="10" r="3" /></svg></span><span><small>Location</small><span>Available worldwide · Remote</span></span></li>
            </ul>
            <div className="contact__socials" data-reveal style={{ '--d': '.2s' }}><Socials withWhatsapp /></div>
          </div>

          <div className="contact__form-wrap" data-reveal style={{ '--d': '.1s' }}>
            <form className="contact-form" id="contactForm" noValidate onSubmit={submit}>
              <div className={fieldClass('name')}><label htmlFor="name">Your name</label><input id="name" name="name" value={form.name} onChange={change} placeholder="Jane Doe" autoComplete="name" required /><span className="field__error">{errors.name}</span></div>
              <div className={fieldClass('email')}><label htmlFor="email">Email address</label><input id="email" name="email" type="email" value={form.email} onChange={change} placeholder="jane@company.com" autoComplete="email" required /><span className="field__error">{errors.email}</span></div>
              <div className="field">
                <label htmlFor="subject">Project type</label>
                <select id="subject" name="subject" value={form.subject} onChange={change}>
                  <option>Web application</option><option>E-commerce store</option><option>Django / Python build</option>
                  <option>Frontend with React / Vue</option><option>AWS / DevOps</option><option>Something else</option>
                </select>
              </div>
              <div className={fieldClass('message')}><label htmlFor="message">Tell me about your project</label><textarea id="message" name="message" rows="5" value={form.message} onChange={change} placeholder="A few lines about what you need, your timeline and budget…" required /><span className="field__error">{errors.message}</span></div>
              <button type="submit" className="btn btn--primary btn--block" disabled={sending}>
                {sending ? 'Sending…' : 'Send message'}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4 20-7z" /><path d="M22 2 11 13" /></svg>
              </button>
              {errors.submit && <p className="contact-form__note">{errors.submit}</p>}
              <p className="contact-form__note">Prefer email? Write to <a href="mailto:haseeb6050589@gmail.com">haseeb6050589@gmail.com</a></p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
