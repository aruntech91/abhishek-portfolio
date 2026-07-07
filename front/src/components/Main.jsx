import React from 'react'

const sections = [
  {
    title: 'About',
    accent: 'from-cyan-400 to-sky-500',
    text: 'I am a motivated and detail-oriented chemistry graduate with a strong interest in analytical techniques, laboratory practices, and problem-solving in scientific environments.',
  },
  {
    title: 'Education',
    accent: 'from-fuchsia-500 to-violet-600',
    text: 'B.Sc. (Hons) Chemistry graduate with solid academic training in chemical analysis, research methods, and practical lab work.',
  },
  {
    title: 'Experience',
    accent: 'from-emerald-400 to-teal-500',
    text: 'Worked as QC Chemist at Dorf Ketal Chemicals India (I) Ltd, contributing to quality checks, analytical testing, and maintaining laboratory standards.',
  },
]

function Main() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-8 text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
          Profile Overview
        </p>
        <h2 className="text-3xl font-bold text-white sm:text-4xl">
          My Journey in Chemistry
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {sections.map((item, index) => (
          <div
            key={item.title}
            className={`section-card rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-[0_20px_60px_rgba(2,6,23,0.35)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_70px_rgba(34,211,238,0.18)] ${index === 1 ? 'md:translate-y-4' : ''}`}
          >
            <div className={`mb-4 h-2 w-24 rounded-full bg-gradient-to-r ${item.accent}`} />
            <h3 className="mb-3 text-2xl font-semibold text-white">{item.title}</h3>
            <p className="leading-7 text-slate-300">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Main
