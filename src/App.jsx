import { useState } from 'react'
import { profile, pipeline, experience, skills, projects, deployment, education } from './data.js'

const card = 'rounded-2xl border border-slate-200 bg-white p-7 dark:border-white/10 dark:bg-white/5'
const muted = 'text-slate-600 dark:text-slate-400'
const focus = 'focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-amber-400'
const Ext = ({ href, className = '', children }) => <a href={href} target="_blank" rel="noopener noreferrer" className={`${focus} ${className}`}>{children}</a>
const Section = ({ id, title, children }) => (
  <section id={id} className="mx-auto max-w-5xl scroll-mt-20 px-6 pt-24">
    <h2 className="mb-8 font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
    {children}
  </section>
)

export default function App() {
  const [step, setStep] = useState(0)
  return (
    <div className="min-h-screen bg-slate-50 font-sans leading-relaxed text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <nav className="sticky top-0 z-10 border-b border-white/10 bg-indigo-950/90 text-white backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-5 gap-y-1 px-6 py-4 text-sm">
          <b className="mr-auto font-display text-base">{profile.name}</b>
          {['About', 'Experience', 'Skills', 'Projects', 'Education', 'Contact'].map(n => (
            <a key={n} href={`#${n.toLowerCase()}`} className={`text-indigo-200 transition hover:text-white ${focus}`}>{n}</a>
          ))}
        </div>
      </nav>

      <header className="bg-indigo-950 bg-[radial-gradient(#ffffff1f_1px,transparent_1px)] bg-size-[22px_22px] text-white">
        <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
          <h1 className="max-w-3xl font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">{profile.headline}</h1>
          <p className="mt-6 max-w-xl text-lg text-indigo-200">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className={`rounded-full bg-amber-400 px-6 py-3 font-semibold text-indigo-950 transition hover:bg-amber-300 ${focus}`}>See my projects</a>
            <Ext href={profile.github} className="rounded-full border border-white/25 px-6 py-3 font-semibold hover:bg-white/10">GitHub profile</Ext>
          </div>
          <div className="mt-16 grid gap-2 sm:grid-cols-5" role="group" aria-label="Stages of my agentic RAG pipeline">
            {pipeline.map(([label], i) => (
              <button key={label} onClick={() => setStep(i)} aria-pressed={i === step}
                className={`cursor-pointer rounded-xl border px-3 py-4 text-sm font-semibold transition ${focus} ${i === step ? 'border-amber-400 bg-amber-400 text-indigo-950' : i < step ? 'border-amber-400/60 bg-white/5' : 'border-white/15 bg-white/5 hover:bg-white/10'}`}>
                {label}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="mt-5 min-h-14 text-indigo-100">{pipeline[step][1]}</p>
        </div>
      </header>

      <main>
        <Section id="about" title="About"><p className={`max-w-2xl text-xl ${muted}`}>{profile.about}</p></Section>

        <Section id="experience" title="Work experience">
          <div className="space-y-6 border-l-2 border-indigo-500 pl-6">
            {experience.map(e => (
              <article key={e.title}>
                <h3 className="font-display text-xl font-bold">{e.title}</h3>
                <p className={`text-sm ${muted}`}>{e.when}</p>
                <p className="mt-2">{e.text}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <ul className="flex flex-wrap gap-3">
            {skills.map(s => <li key={s} className="rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-900 dark:border-indigo-400/30 dark:bg-indigo-400/10 dark:text-indigo-200">{s}</li>)}
          </ul>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p, i) => (
              <article key={p.title} className={`${card} flex flex-col transition hover:border-indigo-400 hover:shadow-xl hover:shadow-indigo-500/10 ${i === 0 ? 'md:col-span-2' : ''}`}>
                <h3 className="font-display text-2xl font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-indigo-700 dark:text-indigo-300">{p.tags}</p>
                <p className={`mt-4 ${muted}`}>{p.text}</p>
                {p.stats && (
                  <div className="mt-5 flex flex-wrap gap-x-10 gap-y-3">
                    {p.stats.map(([v, l]) => <div key={l}><strong className="block font-display text-3xl">{v}</strong><span className={`text-sm ${muted}`}>{l}</span></div>)}
                  </div>
                )}
                {p.points && <ul className="mt-5 grid list-disc gap-x-10 gap-y-1 pl-5 sm:grid-cols-2">{p.points.map(x => <li key={x}>{x}</li>)}</ul>}
                <div className="mt-auto pt-6"><Ext href={p.link} className="font-semibold text-indigo-700 underline underline-offset-4 dark:text-indigo-300">View code on GitHub</Ext></div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="deployment" title="Deployment">
          <div className="grid gap-4 sm:grid-cols-3">
            {deployment.map(([t, d]) => <div key={t} className={card}><h3 className="font-bold">{t}</h3><p className={`mt-2 ${muted}`}>{d}</p></div>)}
          </div>
        </Section>

        <Section id="education" title="Education">
          {education.map(e => <article key={e.degree} className={card}><h3 className="font-display text-xl font-bold">{e.degree}</h3><p className={muted}>{e.where}</p></article>)}
        </Section>
      </main>

      <footer id="contact" className="mt-28 bg-indigo-950 text-white">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="font-display text-4xl font-bold">Get in touch</h2>
          <p className="mt-4"><a href={`mailto:${profile.email}`} className={`text-xl text-amber-300 underline underline-offset-4 ${focus}`}>{profile.email}</a></p>
          <p className="mt-2"><Ext href={profile.github}>GitHub</Ext></p>
        </div>
      </footer>
    </div>
  )
}
