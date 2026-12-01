import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import content from '../content.json'
import { useTheme } from '../hooks/useTheme'

const ui = content.ui

const NAV = [
  { to: '/microscopy', key: 'microscopy' },
  { to: '/stagnant-waters', key: 'stagnantWaters' },
  { to: '/sponges-cnidaria', key: 'spongesCnidaria' },
  { to: '/fish', key: 'fish' },
  { to: '/amphibians', key: 'amphibians' },
  { to: '/reptiles', key: 'reptiles' },
  { to: '/mammals', key: 'mammals' },
  { to: '/simulations', key: 'simulations' },
]

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="4" />
      <path strokeLinecap="round" d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
    </svg>
  )
}
function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.8A8.5 8.5 0 1111.2 3a6.6 6.6 0 009.8 9.8z" />
    </svg>
  )
}

export default function Layout() {
  const { theme, toggleTheme } = useTheme()
  const [progress, setProgress] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const reduce = useReducedMotion()

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      setProgress(max > 0 ? Math.min(1, h.scrollTop / max) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [location.pathname])

  useEffect(() => {
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname])

  return (
    <div className="min-h-screen bg-paper text-ink dark:bg-[#0f1720] dark:text-slate-100">
      {/* نوار پیشرفت مطالعه */}
      <div className="fixed inset-x-0 top-0 z-50 h-[3px] bg-transparent">
        <div
          className="h-full bg-gradient-to-l from-lab-500 to-clay-500"
          style={{ width: `${progress * 100}%`, transition: 'width 90ms linear' }}
        />
      </div>

      <header className="sticky top-0 z-40 border-b border-[#e4dcd0] bg-paper/90 backdrop-blur-md dark:border-slate-700 dark:bg-[#0f1720]/90">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3">
          <Link to="/" className="flex min-w-0 items-center gap-2">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-lab-700 text-sm font-bold text-white shadow-sm dark:bg-lab-500">
              Z
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[13px] font-bold leading-tight sm:text-sm">
                {content.meta.siteTitle}
              </span>
              <span className="block truncate text-[10px] text-slate-500 dark:text-slate-400">
                {content.meta.author}
              </span>
            </span>
          </Link>

          <div className="ms-auto flex items-center gap-1">
            <button
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? ui.light : ui.dark}
              className="grid h-9 w-9 place-items-center rounded-lg text-slate-600 transition hover:bg-black/5 active:scale-95 dark:text-slate-300 dark:hover:bg-white/10"
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label="فهرست"
              className="grid h-9 w-9 place-items-center rounded-lg text-slate-600 transition hover:bg-black/5 active:scale-95 md:hidden dark:text-slate-300 dark:hover:bg-white/10"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9">
                {menuOpen ? (
                  <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* ناوبری دسکتاپ */}
        <nav className="mx-auto hidden max-w-5xl gap-1 overflow-x-auto px-3 pb-2 md:flex">
          {NAV.map((item) => {
            const active = location.pathname === item.to
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-[13px] transition ${
                  active
                    ? 'bg-lab-700 text-white shadow-sm dark:bg-lab-500'
                    : 'text-slate-600 hover:bg-black/5 dark:text-slate-300 dark:hover:bg-white/10'
                }`}
              >
                {ui[item.key]}
              </Link>
            )
          })}
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={reduce ? false : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-[#e4dcd0] md:hidden dark:border-slate-700"
            >
              <div className="grid grid-cols-2 gap-1 p-3">
                {NAV.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`rounded-lg px-3 py-2 text-[13px] ${
                      location.pathname === item.to
                        ? 'bg-lab-700 text-white dark:bg-lab-500'
                        : 'bg-white/70 text-slate-700 dark:bg-white/5 dark:text-slate-300'
                    }`}
                  >
                    {ui[item.key]}
                  </Link>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main className="mx-auto w-full max-w-5xl px-4 pb-24 pt-5">
        <Outlet />
      </main>

      <footer className="border-t border-[#e4dcd0] py-6 text-center text-[11px] leading-relaxed text-slate-500 dark:border-slate-700 dark:text-slate-400">
        <p>{content.meta.course}</p>
        <p>{content.meta.siteSubtitle}</p>
        <p className="mt-1">{content.meta.author}</p>
      </footer>
    </div>
  )
}
