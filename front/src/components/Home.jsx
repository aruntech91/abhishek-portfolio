import React from 'react'
import About from './About'

function Home() {
  return (
    <section id="home" className="relative overflow-hidden px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.18),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(192,132,252,0.18),_transparent_30%)]" />

      <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-[0_20px_60px_rgba(2,6,23,0.35)] backdrop-blur-xl sm:p-8 lg:p-10">
          <p className="mb-4 inline-block rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-sm font-medium text-cyan-300">
            Welcome to my portfolio
          </p>
          <h1 className="text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
            Hey, I’m{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-fuchsia-400 bg-clip-text text-transparent">
              Abhishek
            </span>
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-300 sm:text-xl">
            Motivated and detail-oriented B.Sc. (Hons) Chemistry graduate with a strong foundation in analytical techniques, laboratory practices, and chemical research. I’m eager to apply academic knowledge in a practical environment and contribute to innovative solutions in the chemical or related industries.
          </p>

          <div className="mt-8 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
              Contact with me
            </p>
            <a
              href="mailto:mradhey564@gmail.com"
              className="mt-2 block text-lg font-medium text-white transition duration-300 hover:text-cyan-300"
            >
              mradhey564@gmail.com
            </a>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="animate-[float_4s_ease-in-out_infinite] rounded-3xl border border-white/10 bg-slate-800/80 p-3 shadow-[0_20px_60px_rgba(15,23,42,0.4)] backdrop-blur-md">

            <About />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Home
