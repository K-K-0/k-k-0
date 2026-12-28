import { useEffect, useRef, useState } from 'react'
import { profile, pipeline, experience, skills, projects, deployment, education, certifications } from './data.js'

const focus = 'focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-cyan-300'
const glass = 'rounded-3xl border border-white/10 bg-white/5 p-5 sm:p-7 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-violet-400/60 hover:shadow-2xl hover:shadow-violet-500/20'
const shell = 'mx-auto max-w-5xl px-5 sm:px-6 xl:max-w-6xl'

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect() }
    })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }}
      className={`min-w-0 transition duration-700 ${shown ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} ${className}`}>
      {children}
    </div>
  )
}

const Section = ({ id, title, children }) => (
  <section id={id} className={`${shell} scroll-mt-16 pt-16 sm:pt-28`}>
    <Reveal>
      <h2 className="mb-6 font-display text-3xl font-bold tracking-tight sm:mb-10 sm:text-4xl">{title}</h2>
    </Reveal>
    {children}
  </section>
)

export default function App() {
  const [step, setStep] = useState(0)
  const [auto, setAuto] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    if (!auto) return
    const t = setInterval(() => setStep(s => (s + 1) % pipeline.length), 2500)
    return () => clearInterval(t)
  }, [auto])

  return (
    <div className="relative min-h-screen overflow-x-clip bg-slate-950 font-sans leading-relaxed text-slate-100">
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-0 size-72 animate-drift rounded-full bg-violet-600/30 blur-3xl sm:size-96" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-60 size-72 animate-drift rounded-full bg-cyan-500/20 blur-3xl [animation-delay:-7s] sm:size-96" />

      <nav className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/70 backdrop-blur-lg">
        <div className={`${shell} flex flex-col md:flex-row md:items-center md:justify-between`}>
          <b className="pt-3 font-display text-base md:py-4">{profile.name}</b>
          {/* one swipeable row on phones, so the sticky bar stays short */}
          <div className="-mx-5 flex overflow-x-auto px-3 text-sm sm:-mx-6 sm:px-4 md:mx-0 md:px-0">
            {['About', 'Experience', 'Skills', 'Projects', 'Education', 'Contact'].map(n => (
              <a key={n} href={`#${n.toLowerCase()}`} className={`shrink-0 px-2 py-3 text-slate-400 transition hover:text-cyan-300 md:px-2.5 ${focus} focus-visible:-outline-offset-3`}>{n}</a>
            ))}
          </div>
        </div>
      </nav>

      <header className={`${shell} relative pt-14 sm:pt-32`}>
        <div className="animate-rise">
          <h1 className="animate-shine bg-linear-to-r from-violet-300 via-cyan-300 to-violet-300 bg-size-[200%_auto] bg-clip-text pb-2 font-display text-4xl font-bold tracking-tight text-balance wrap-break-word text-transparent sm:text-6xl lg:text-7xl">
            {profile.headline}
          </h1>
          <p className="mt-5 max-w-2xl text-base text-slate-300 sm:mt-6 sm:text-lg">{profile.intro}</p>
          <div className="mt-8 flex flex-col gap-3 text-center sm:flex-row">
            <a href="#projects" className={`rounded-full bg-linear-to-r from-violet-500 to-cyan-500 px-7 py-3 font-semibold text-slate-950 transition hover:scale-105 ${focus}`}>See my projects</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className={`rounded-full border border-white/20 px-7 py-3 font-semibold transition hover:bg-white/10 ${focus}`}>GitHub profile</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={`rounded-full border border-white/20 px-7 py-3 font-semibold transition hover:bg-white/10 ${focus}`}>LinkedIn</a>
          </div>
        </div>

        <div className={`${glass} mt-12 animate-rise [animation-delay:200ms] sm:mt-16`}>
          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap" role="group" aria-label="Stages of my agentic RAG pipeline">
            {pipeline.map(([label], i) => (
              <button key={label} aria-pressed={i === step}
                onClick={() => { setStep(i); setAuto(false) }}
                className={`min-h-11 cursor-pointer rounded-xl border px-3 py-3 text-sm font-semibold transition duration-500 last:odd:col-span-2 sm:flex-1 sm:basis-36 ${focus} ${i === step ? 'border-cyan-300 bg-cyan-300 text-slate-950 shadow-lg shadow-cyan-400/40' : i < step ? 'border-violet-400/60 bg-violet-500/15' : 'border-white/10 hover:bg-white/10'}`}>
                {label}
              </button>
            ))}
          </div>
          <div className="mt-5 h-1 rounded-full bg-white/10">
            <div className="h-full rounded-full bg-linear-to-r from-violet-400 to-cyan-300 transition-all duration-500"
              style={{ width: `${((step + 1) / pipeline.length) * 100}%` }} />
          </div>
          {/* all descriptions share one cell: height fits the longest, so the page never jumps */}
          <div className="mt-4 grid">
            {pipeline.map(([label, text], i) => (
              <p key={label} className={`col-start-1 row-start-1 text-slate-300 ${i === step ? 'animate-rise' : 'invisible'}`}>{text}</p>
            ))}
          </div>
          <button onClick={() => setAuto(!auto)} className={`mt-2 min-h-11 cursor-pointer text-sm text-cyan-300 ${focus}`}>
            {auto ? 'Pause animation' : 'Play animation'}
          </button>
        </div>
      </header>

      <main className="relative">
        <Section id="about" title="About">
          <Reveal><p className="max-w-3xl text-lg text-slate-300 sm:text-xl">{profile.about}</p></Reveal>
        </Section>

        <Section id="experience" title="Experience">
          <div className="space-y-8">
            {experience.map(e => (
              <Reveal key={e.title}>
                <article className="border-l-2 border-violet-400 pl-4 sm:pl-6">
                  <h3 className="font-display text-xl font-bold">{e.title}</h3>
                  <p className="text-sm text-cyan-300">{e.when}</p>
                  <p className="mt-2 max-w-3xl text-slate-300">{e.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
            {skills.map(([group, items]) => (
              <Reveal key={group}>
                <div className={`${glass} h-full`}>
                  <h3 className="font-display text-lg font-bold">{group}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {items.map(x => <li key={x} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm">{x}</li>)}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.title} className={i === 0 ? 'md:col-span-2' : ''}>
                <article className={`${glass} flex h-full flex-col wrap-break-word`}>
                  <h3 className="font-display text-xl font-bold sm:text-2xl">{p.title}</h3>
                  <p className="mt-2 text-sm text-violet-300">{p.tags}</p>
                  <p className="mt-4 text-slate-300">{p.text}</p>
                  {p.stats && (
                    <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 sm:flex sm:flex-wrap sm:gap-x-10">
                      {p.stats.map(([v, l]) => (
                        <div key={l}>
                          <strong className="block font-display text-2xl text-cyan-300 sm:text-3xl">{v}</strong>
                          <span className="text-sm text-slate-400">{l}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  {p.points && (
                    <ul className="mt-5 list-disc space-y-1 pl-5 text-slate-300 marker:text-violet-400">
                      {p.points.map(x => <li key={x}>{x}</li>)}
                    </ul>
                  )}
                  <div className="mt-auto flex flex-wrap gap-x-6 pt-6 font-semibold text-cyan-300">
                    {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" className={`py-2 hover:underline ${focus}`}>Try live demo</a>}
                    <a href={p.link} target="_blank" rel="noopener noreferrer" className={`py-2 hover:underline ${focus}`}>
                      {p.link.includes('github.com') ? 'View code on GitHub' : 'View project files'}
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="deployment" title="Deployment">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {deployment.map(([t, d], i) => (
              <Reveal key={t} delay={i * 100}>
                <div className={`${glass} h-full wrap-break-word`}>
                  <h3 className="font-bold text-cyan-300">{t}</h3>
                  <p className="mt-2 text-slate-300">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="education" title="Education">
          <div className="space-y-4">
            {education.map(e => (
              <Reveal key={e.degree}>
                <article className={glass}>
                  <h3 className="font-display text-xl font-bold">{e.degree}</h3>
                  <p className="text-slate-400">{e.where}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <h3 className="mt-10 mb-3 font-display text-xl font-bold">Certifications</h3>
          <ul className="list-disc space-y-1 pl-5 text-slate-300 marker:text-violet-400">
            {certifications.map(c => <li key={c}>{c}</li>)}
          </ul>
        </Section>
      </main>

      <footer id="contact" className="relative mt-20 border-t border-white/10 px-5 py-14 text-center sm:mt-32 sm:px-6 sm:py-20">
        <Reveal>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Let’s build something</h2>
          <a href={`mailto:${profile.email}`} className={`mt-5 inline-block py-2 text-base wrap-anywhere text-cyan-300 hover:underline sm:text-xl ${focus}`}>{profile.email}</a>
        </Reveal>
      </footer>
    </div>
  )
}