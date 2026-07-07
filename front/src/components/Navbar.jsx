import React from 'react'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full px-4 py-3 sm:px-6 lg:px-8">
      <nav className="navbar-glow mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/10 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-700 px-3 py-2 shadow-[0_10px_35px_rgba(15,23,42,0.35)] backdrop-blur-md">
        <div className="navbar-start">
          <div className="dropdown lg:hidden">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost rounded-full border border-white/10 text-slate-100 hover:bg-white/10"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 w-52 rounded-box border border-white/10 bg-slate-900/95 p-2 text-slate-100 shadow-2xl"
            >
              {navItems.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="rounded-lg transition-colors duration-300 hover:bg-white/10">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <a
            href="#home"
            className="ml-1 text-xl font-semibold tracking-wide text-white transition-transform duration-300 hover:scale-105"
          >
            <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-fuchsia-400 bg-clip-text text-transparent">
              Abhishek
            </span>
          </a>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal flex items-center gap-1 px-1">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="group relative rounded-full px-3 py-2 text-sm font-medium text-slate-200 transition-all duration-300 hover:text-white"
                >
                  {item.label}
                  <span className="absolute bottom-1 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-400 transition-all duration-300 group-hover:w-4/5" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="navbar-end">
          <a
            href="#contact"
            className="rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            Let’s Talk
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
