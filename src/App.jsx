import { useEffect, useRef, useState } from 'react'
import { personal, projects, work, education, techGroups, wordCloud, howIWork } from './data.js'

/* ---------- helpers ---------- */

function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('in')),
      { threshold: 0.15 }
    )
    el.querySelectorAll('.reveal, .block-reveal').forEach((n) => io.observe(n))
    if (el.classList.contains('reveal') || el.classList.contains('block-reveal')) io.observe(el)
    return () => io.disconnect()
  }, [])
  return ref
}

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (el.classList.add('in'), io.disconnect()),
      { threshold: 0.15 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  )
}

function ArrowButton({ href, children, dark = false, external = false }) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className="group inline-flex items-center gap-4 text-sm font-semibold tracking-[0.18em] uppercase"
    >
      <span
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors ${
          dark ? 'bg-white/15 text-white group-hover:bg-white group-hover:text-black' : 'bg-[#e9e9e9] text-[#363636] group-hover:bg-[#363636] group-hover:text-white'
        }`}
      >
        <span aria-hidden="true" className="text-lg leading-none transition-transform group-hover:translate-x-0.5">→</span>
      </span>
      <span className={dark ? 'text-white' : 'text-[#363636]'}>{children}</span>
    </a>
  )
}

/* ---------- preloader ---------- */

function Preloader({ done }) {
  const [gone, setGone] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setGone(true), 2100)
    return () => clearTimeout(t)
  }, [])
  if (gone) return null
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black text-white" aria-hidden="true">
      <p className="text-sm font-medium tracking-[0.45em] text-neutral-400 sm:text-base">IMRAN&nbsp;SHAH</p>
      <div className="mt-6 h-px w-56 overflow-hidden bg-neutral-800">
        <div className="preloader-bar h-full bg-white" />
      </div>
    </div>
  )
}

/* ---------- header ---------- */

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-[#f9f9f9]">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-center px-5 sm:px-8">
        <nav aria-label="Main" className="flex items-center gap-6 text-[13px] font-medium tracking-[0.14em] text-neutral-500 uppercase sm:gap-10">
          <a className="transition-colors hover:text-black" href="#home">About</a>
          <a className="transition-colors hover:text-black" href="#works">Works</a>
          <a className="hidden transition-colors hover:text-black sm:inline" href="#skills">Skills</a>
          <a className="transition-colors hover:text-black" href="#experience">Experience</a>
          <a className="transition-colors hover:text-black" href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  )
}

/* ---------- hero ---------- */

function Hero({ loaded }) {
  const [scrollY, setScrollY] = useState(0)
  useEffect(() => {
    let raf = 0
    let target = 0
    let current = 0
    const onScroll = () => { target = window.scrollY }
    const tick = () => {
      current += (target - current) * 0.08
      setScrollY(current)
      raf = requestAnimationFrame(tick)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    raf = requestAnimationFrame(tick)
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])

  return (
    <section id="home" className="relative overflow-hidden bg-[#f9f9f9] pt-20">

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-5 pt-10 pb-12 sm:px-8 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-2 lg:pt-0">
        <div className="relative z-10 pt-6 pb-4">
          <h1 className="font-display text-[clamp(2.6rem,12.5vw,4.75rem)] leading-[0.95] font-extrabold tracking-tight text-[#363636] sm:text-7xl lg:text-[76px]">
            <span className="reveal-line"><span>Creative</span></span>
            <span className="reveal-line"><span>developer &amp;</span></span>
            <span className="reveal-line"><span>designer.</span></span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-neutral-500 sm:text-lg">{personal.about}</p>
          <p className="mt-4 text-sm text-neutral-500">
            {personal.role} — {personal.location}. Currently {personal.currentRole}, {personal.currentCompany}.
          </p>
          <div className="mt-8">
            <ArrowButton href="#works">See my works</ArrowButton>
          </div>
          <p className="mt-12 text-sm text-neutral-500">
            <a className="underline underline-offset-4 hover:text-black" href={personal.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <span className="mx-2 text-neutral-300">/</span>
            <a className="underline underline-offset-4 hover:text-black" href={personal.socials.github} target="_blank" rel="noreferrer">GitHub</a>
            <span className="mx-2 text-neutral-300">/</span>
            <a className="underline underline-offset-4 hover:text-black" href={personal.socials.instagram} target="_blank" rel="noreferrer">Instagram</a>
            <span className="mx-2 text-neutral-300">/</span>
            <a className="underline underline-offset-4 hover:text-black" href={personal.socials.twitter} target="_blank" rel="noreferrer">X / Twitter</a>
          </p>
        </div>

        {/* Square black-and-white portrait over the big X — no round
            circle and no colour gradient ring, to match the monochrome UI. */}
        <div className="relative flex items-center justify-center" style={{ transform: `translateY(${Math.min(scrollY * 0.08, 28)}px)` }}>
          <div className="relative w-full max-w-[520px]">
            <svg viewBox="0 0 400 400" className="absolute -inset-5 z-0 h-[calc(100%+40px)] w-[calc(100%+40px)]" fill="none" aria-hidden="true">
              <path d="M40 40 L360 360 M360 40 L40 360" stroke="#363636" strokeWidth="34" />
            </svg>
            <img src={personal.img} alt="Portrait of Imran Shah" className="floaty relative z-10 block aspect-square w-full border-2 border-[#363636] object-cover shadow-[0_18px_30px_rgba(0,0,0,0.12)]" />
          </div>
        </div>
      </div>

      <a href="#works" className="absolute top-1/2 right-5 z-10 hidden items-center gap-3 text-[11px] font-semibold tracking-[0.35em] text-neutral-400 uppercase [writing-mode:vertical-rl] transition-colors hover:text-black xl:flex">
        Scroll down <span aria-hidden="true">↓</span>
      </a>
    </section>
  )
}

/* ---------- experience / education (below My Skills) ---------- */

function ExperienceSection() {
  const ref = useReveal()
  return (
    <section id="experience" ref={ref} className="relative scroll-mt-20 bg-[#363636] text-white">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="reveal">
            <h3 className="text-sm font-semibold tracking-[0.2em] text-white/70 uppercase">Experience</h3>
            <ul className="mt-5 divide-y divide-white/15">
              {work.map((w) => (
                <li key={w.position + w.company} className="py-4">
                  <p className="font-semibold">{w.position}</p>
                  <p className="mt-1 text-sm text-white/65">{w.company} · {w.location} · {w.type}</p>
                  <p className="mt-1 text-sm text-white/50">{w.duration}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal">
            <h3 className="text-sm font-semibold tracking-[0.2em] text-white/70 uppercase">Education</h3>
            <ul className="mt-5 divide-y divide-white/15">
              {education.map((e) => (
                <li key={e.position} className="py-4">
                  <p className="font-semibold">{e.position}</p>
                  <p className="mt-1 text-sm text-white/65">{e.company} · {e.location}</p>
                  <p className="mt-1 text-sm text-white/50">{e.duration}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- works ---------- */

function Works() {
  const [active, setActive] = useState(null)
  const ref = useReveal()
  return (
    <section id="works" ref={ref} className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <h2 className="block-reveal font-display text-4xl font-extrabold tracking-tight text-[#363636] sm:text-5xl">Crafted with love.</h2>
        <p className="reveal mt-4 max-w-xl text-neutral-500">A selection of recent work — WordPress sites for UAE businesses, and tools built in PHP, JavaScript and Python.</p>

        <ul className="mt-12">
          {projects.map((p, i) => {
            const num = String(i + 1).padStart(2, '0')
            const tags = p.tech.filter((t) => t !== p.category)
            const row = (
              <div
                className="work-row group relative flex min-h-[170px] flex-col items-start gap-4 overflow-hidden border-t border-neutral-200 py-6 last:border-b sm:flex-row sm:items-center sm:gap-8 sm:py-8"
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
              >
                <span className="hidden w-16 shrink-0 items-center gap-2 text-xs font-semibold tracking-widest text-neutral-400 sm:flex"><span className="h-px w-6 bg-neutral-300" />{num}</span>
                <span className="work-num pointer-events-none absolute -top-2 left-2 text-[84px] select-none sm:left-20 sm:text-[150px]" aria-hidden="true">{num}</span>
                <div className="relative w-full min-w-0 flex-1 sm:w-auto">
                  <h3 className="work-title font-display text-3xl font-extrabold tracking-tight break-words sm:text-[44px] sm:leading-none">{p.title}</h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-500">{p.description}</p>
                  <p className="mt-3 text-[11px] font-semibold tracking-[0.25em] text-neutral-400 uppercase">{p.category}{tags.length ? ` · ${tags.join(' / ')}` : ''}</p>
                </div>
                {p.link ? (
                  <a href={p.link} target="_blank" rel="noreferrer" className="relative z-10 flex shrink-0 items-center gap-3 rounded-full border border-neutral-200 bg-white px-4 py-2.5 text-xs font-semibold tracking-[0.15em] uppercase transition-colors hover:border-[#363636] hover:bg-[#363636] hover:text-white">
                    {p.linkLabel} <span aria-hidden="true">→</span>
                  </a>
                ) : (
                  <span className="relative z-10 shrink-0 rounded-full border border-dashed border-neutral-300 bg-white px-4 py-2.5 text-xs font-semibold tracking-[0.15em] text-neutral-400 uppercase" title="Live link on request — the original ibiza.com address is a domain-for-sale page">
                    Live link on request
                  </span>
                )}
                {/* Floating preview, desktop only, inside the row */}
                <span className="work-preview absolute top-1/2 right-44 z-0 hidden w-[260px] lg:block" aria-hidden="true">
                  <span className="absolute inset-0 translate-x-3 translate-y-3 bg-[#363636]" />
                  <img src={p.image} alt="" className="relative aspect-[16/10] w-full border border-neutral-200 bg-white object-cover" loading="lazy" />
                </span>
              </div>
            )
            return <li key={p.title}>{row}</li>
          })}
        </ul>
        <p className="mt-8 text-right text-sm text-neutral-400">There's more on GitHub — <a className="font-semibold text-[#363636] underline underline-offset-4" href={personal.socials.github} target="_blank" rel="noreferrer">github.com/whatimran</a></p>
      </div>
    </section>
  )
}

/* ---------- skills ---------- */

function Skills() {
  const ref = useReveal()
  return (
    <section id="skills" className="scroll-mt-20">
      {/* Word cloud, dark */}
      <div className="overflow-hidden bg-[#363636] text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
          <p className="text-sm font-semibold tracking-[0.2em] text-white/70">WHAT I DO —</p>
          <div className="mt-8 flex flex-wrap items-baseline gap-x-6 gap-y-2" aria-label="Areas of work">
            {wordCloud.map((w, i) => (
              <span key={w} className={`font-display font-extrabold tracking-tight ${i % 3 === 0 ? 'outline-text-solid text-3xl sm:text-6xl' : 'outline-text text-3xl sm:text-6xl'}`}>{w}</span>
            ))}
          </div>
        </div>
      </div>

      {/* How I work, white */}
      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <h2 className="font-display text-4xl font-extrabold tracking-tight text-[#363636] sm:text-5xl">How I work</h2>
            <p className="max-w-xl leading-relaxed text-neutral-500">
              Every project starts with the client's needs and a look at what competitors do — then wireframes, design and a build that is easy to use and easy to find.
            </p>
          </div>
          <ol className="mt-12 grid gap-px bg-neutral-200 sm:grid-cols-2 lg:grid-cols-4">
            {howIWork.map((s) => (
              <li key={s.step} className="bg-white p-6">
                <p className="font-display text-3xl font-extrabold text-neutral-300">{s.step}</p>
                <h3 className="mt-4 font-display text-lg font-bold text-[#363636]">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-500">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* My skills, pale grey: Languages & Frameworks and Tools only */}
      <div ref={ref} className="bg-[#f9f9f9]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <h2 className="font-display text-4xl font-extrabold tracking-tight text-[#363636]">My skills</h2>
          <div className="mt-10 grid gap-10 sm:grid-cols-2">
            {techGroups.map((g) => (
              <div key={g.heading} className="reveal">
                <h3 className="text-sm font-semibold tracking-[0.2em] text-neutral-400 uppercase">{g.heading}</h3>
                <ul className="mt-4 space-y-3">
                  {g.items.map((t) => (
                    <li key={t.name} className="flex items-center gap-3 text-[15px] font-medium text-[#363636]">
                      <img src={t.icon} alt="" className="h-6 w-6 object-contain" loading="lazy" />
                      {t.name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- contact / footer ---------- */

function Contact() {
  const [sent, setSent] = useState(false)
  return (
    <footer id="contact" className="relative scroll-mt-20 overflow-hidden bg-black text-white">
      <div className="relative mx-auto max-w-7xl px-5 pt-20 pb-8 sm:px-8 sm:pt-28">
        <div aria-hidden="true" className="pointer-events-none absolute bottom-24 left-0 hidden h-24 w-24 rounded-tr-full border-t border-l border-white/30 md:block" />
        <div className="relative text-center">
          <h2 className="font-display mx-auto max-w-3xl text-5xl leading-[1.02] font-extrabold tracking-tight sm:text-6xl">Let's work<br />together.</h2>
          <p className="mt-5 text-neutral-400">For freelance projects and collaborations — {personal.location}.</p>
          <div className="mt-8 flex justify-center">
            <ArrowButton href={`mailto:${personal.email}`} dark>Say hello</ArrowButton>
          </div>
          <p className="mt-6 text-sm text-neutral-400">
            <a className="underline underline-offset-4 hover:text-white" href={`mailto:${personal.email}`}>{personal.email}</a>
            <span className="mx-3 text-neutral-600">·</span>
            <a className="underline underline-offset-4 hover:text-white" href={`tel:${personal.phone.replace(/\s/g, '')}`}>{personal.phone}</a>
          </p>

          <form
            className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row"
            onSubmit={(e) => { e.preventDefault(); window.location.href = `mailto:${personal.email}?subject=${encodeURIComponent('Project enquiry from portfolio')}`; setSent(true) }}
          >
            <label className="sr-only" htmlFor="behance-email">Your email</label>
            <input id="behance-email" type="email" required placeholder="Your email" className="min-w-0 flex-1 rounded-full border border-white/25 bg-transparent px-5 py-3 text-sm text-white placeholder:text-neutral-500 focus:border-white focus:outline-none" />
            <button type="submit" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-neutral-200">Contact me</button>
          </form>
          {sent && <p className="mt-3 text-sm text-neutral-400">Your mail app should have opened with a message to {personal.email}.</p>}
        </div>

        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-sm text-neutral-400 sm:flex-row">
          <p>© {new Date().getFullYear()} {personal.shortName} · {personal.location}</p>
          <p className="flex gap-4">
            <a className="hover:text-white" href={personal.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="hover:text-white" href={personal.socials.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="hover:text-white" href={personal.socials.instagram} target="_blank" rel="noreferrer">Instagram</a>
            <a className="hover:text-white" href={personal.socials.twitter} target="_blank" rel="noreferrer">X / Twitter</a>
          </p>
          <a className="hover:text-white" href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 1700)
    return () => clearTimeout(t)
  }, [])
  return (
    <div className={loaded ? 'loaded' : ''}>
      <Preloader done={loaded} />
      <Header />
      <main>
        <Hero loaded={loaded} />
        <Works />
        <Skills />
        <ExperienceSection />
      </main>
      <Contact />
    </div>
  )
}
