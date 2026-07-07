import React from 'react'

function Footer() {
  return (
    <footer className="mx-auto mt-10 w-full max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-white/10 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-8 text-center shadow-[0_20px_60px_rgba(2,6,23,0.35)] backdrop-blur-xl sm:p-10">
        <div className="mb-4 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-sm font-medium text-cyan-300">
          Let’s connect
        </div>

        <h3 className="text-2xl font-semibold text-white sm:text-3xl">
          Thanks for visiting my portfolio
        </h3>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
          I’m always open to new opportunities, collaborations, and conversations in chemistry, research, and quality-focused roles.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm text-slate-300">
          <a href="mailto:your.email@example.com" className="rounded-full border border-white/10 bg-white/5 px-4 py-2 transition duration-300 hover:bg-cyan-400/10 hover:text-cyan-300">
            mradhey564@gmail.com
          </a>
         
        </div>

    

        <p className="mt-8 text-sm text-slate-400">
          © {new Date().getFullYear()} Abhishek. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
