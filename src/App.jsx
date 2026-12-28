import { useEffect, useRef, useState } from 'react'
import { profile, pipeline, experience, skills, projects, deployment, education } from './data.js'

const focus = 'focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-cyan-300'
const glass = 'rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-violet-400/60 hover:shadow-2xl hover:shadow-violet-500/20'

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
      className={`transition duration-700 ${shown ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} ${className}`}>
      {children}
    </div>
  )
}

const Section = ({ id, title, children }) => (
  <section id={id} className="mx-auto max-w-5xl scroll-mt-16 px-6 pt-28">
    <Reveal>
      <h2 className="mb-10 font-display text-4xl font-bold tracking-tight">{title}</h2>
    </Reveal>
    {children}
  </section>
)

function LatencyChart() {
  const bars = [['Before', '~14 s', '100%', 'bg-violet-400'], ['After', '2–3 s', '18%', 'bg-cyan-400']]
  return (
    <figure className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-7">
      <figcaption className="mb-4 font-bold">RAG response latency (lower is better)</figcaption>
      {bars.map(([label, value, width, color]) => (
        <div key={label} className="mb-3 flex items-center gap-3 text-sm">
          <span className="w-14">{label}</span>
          <div className="h-5 flex-1">
            <div className={`h-full rounded-full ${color} animate-[grow_1.2s_ease-out]`} style={{ width }} />
          </div>
          <strong className="w-12">{value}</strong>
        </div>
      ))}
    </figure>
  )
}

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
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-0 size-96 animate-drift rounded-full bg-violet-600/30 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-60 size-96 animate-drift rounded-full bg-cyan-500/20 blur-3xl [animation-delay:-7s]" />

      <nav className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/70 backdrop-blur-lg">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-5 gap-y-1 px-6 py-4 text-sm">
          <b className="mr-auto font-display text-base">{profile.name}</b>
          {['About', 'Experience', 'Skills', 'Projects', 'Education', 'Contact'].map(n => (
            <a key={n} href={`#${n.toLowerCase()}`} className={`text-slate-400 transition hover:text-cyan-300 ${focus}`}>{n}</a>
          ))}
        </div>
      </nav>

      <header className="relative mx-auto max-w-5xl px-6 pt-24 sm:pt-32">
        <div className="animate-rise">
          <h1 className="animate-shine bg-linear-to-r from-violet-300 via-cyan-300 to-violet-300 bg-size-[200%_auto] bg-clip-text pb-2 font-display text-5xl font-bold tracking-tight text-transparent sm:text-7xl">
            {profile.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">{profile.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className={`rounded-full bg-linear-to-r from-violet-500 to-cyan-500 px-7 py-3 font-semibold text-slate-950 transition hover:scale-105 ${focus}`}>See my projects</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className={`rounded-full border border-white/20 px-7 py-3 font-semibold transition hover:bg-white/10 ${focus}`}>GitHub profile</a>
          </div>
        </div>

        <div className={`${glass} mt-16 animate-rise [animation-delay:200ms]`}>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Stages of my agentic RAG pipeline">
            {pipeline.map(([label], i) => (
              <button key={label} aria-pressed={i === step}
                onClick={() => { setStep(i); setAuto(false) }}
                className={`flex-1 basis-36 cursor-pointer rounded-xl border px-3 py-3 text-sm font-semibold transition duration-500 ${focus} ${i === step ? 'border-cyan-300 bg-cyan-300 text-slate-950 shadow-lg shadow-cyan-400/40' : i < step ? 'border-violet-400/60 bg-violet-500/15' : 'border-white/10 hover:bg-white/10'}`}>
                {label}
              </button>
            ))}
          </div>
          <div className="mt-5 h-1 rounded-full bg-white/10">
            <div className="h-full rounded-full bg-linear-to-r from-violet-400 to-cyan-300 transition-all duration-500"
              style={{ width: `${((step + 1) / pipeline.length) * 100}%` }} />
          </div>
          <p key={step} className="mt-4 min-h-14 animate-rise text-slate-300">{pipeline[step][1]}</p>
          <button onClick={() => setAuto(!auto)} className={`cursor-pointer text-sm text-cyan-300 ${focus}`}>
            {auto ? 'Pause animation' : 'Play animation'}
          </button>
        </div>
      </header>

      <main className="relative">
        <Section id="about" title="About">
          <Reveal><p className="max-w-3xl text-xl text-slate-300">{profile.about}</p></Reveal>
        </Section>

        <Section id="experience" title="Experience">
          {experience.map(e => (
            <Reveal key={e.title}>
              <article className="border-l-2 border-violet-400 pl-6">
                <h3 className="font-display text-xl font-bold">{e.title}</h3>
                <p className="text-sm text-cyan-300">{e.when}</p>
                <p className="mt-2 text-slate-300">{e.text}</p>
              </article>
            </Reveal>
          ))}
        </Section>

        <Section id="skills" title="Skills">
          <ul className="flex flex-wrap gap-3">
            {skills.map((s, i) => (
              <li key={s}>
                <Reveal delay={i * 30}>
                  <span className="block rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold transition hover:-translate-y-1 hover:border-cyan-300 hover:text-cyan-300">{s}</span>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.title} className={i === 0 ? 'md:col-span-2' : ''}>
                <article className={`${glass} flex h-full flex-col`}>
                  <h3 className="font-display text-2xl font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm text-violet-300">{p.tags}</p>
                  <p className="mt-4 text-slate-300">{p.text}</p>
                  {p.stats && (
                    <div className="mt-6 flex flex-wrap gap-x-10 gap-y-3">
                      {p.stats.map(([v, l]) => (
                        <div key={l}>
                          <strong className="block font-display text-3xl text-cyan-300">{v}</strong>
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
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className={`mt-auto pt-6 font-semibold text-cyan-300 hover:underline ${focus}`}>
                    {p.link.includes('github.com') ? 'View code on GitHub' : 'View project files'} →
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="deployment" title="Deployment">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {deployment.map(([t, d], i) => (
              <Reveal key={t} delay={i * 100}>
                <div className={`${glass} h-full`}>
                  <h3 className="font-bold text-cyan-300">{t}</h3>
                  <p className="mt-2 text-slate-300">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="education" title="Education">
          {education.map(e => (
            <Reveal key={e.degree}>
              <article className={glass}>
                <h3 className="font-display text-xl font-bold">{e.degree}</h3>
                <p className="text-slate-400">{e.where}</p>
              </article>
            </Reveal>
          ))}
        </Section>
      </main>

      <footer id="contact" className="relative mt-32 border-t border-white/10 px-6 py-20 text-center">
        <Reveal>
          <h2 className="font-display text-4xl font-bold">Let’s build something</h2>
          <a href={`mailto:${profile.email}`} className={`mt-5 inline-block break-all text-xl text-cyan-300 hover:underline ${focus}`}>{profile.email}</a>
        </Reveal>
      </footer>
    </div>
  )
}