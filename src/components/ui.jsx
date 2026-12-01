import { Link, useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import content from '../content.json'

const ui = content.ui

export function Reveal({ children, delay = 0, y = 16, className = '' }) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export function SectionTitle({ children, id }) {
  return (
    <h2 id={id} className="section-title scroll-mt-24">
      {children}
    </h2>
  )
}

export function SubTitle({ children }) {
  return (
    <h3 className="mb-2 mt-4 text-[15px] font-bold text-clay-600 dark:text-clay-400">{children}</h3>
  )
}

export function Paragraph({ children }) {
  return (
    <p className="text-justify text-[14px] leading-8 text-slate-700 dark:text-slate-300">{children}</p>
  )
}

export function Card({ children, className = '' }) {
  return <div className={`paper-box ${className}`}>{children}</div>
}

export function NumberedList({ items, start = 1, className = '' }) {
  return (
    <ol className={`space-y-2 ${className}`}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-2 text-[14px] leading-8 text-slate-700 dark:text-slate-300">
          <span className="mt-1.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lab-100 text-[11px] font-bold text-lab-700 dark:bg-lab-700/40 dark:text-lab-200">
            {start + i}
          </span>
          <span className="text-justify">{item}</span>
        </li>
      ))}
    </ol>
  )
}

export function BulletList({ items, className = '' }) {
  return (
    <ul className={`space-y-2 ${className}`}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-2 text-[14px] leading-8 text-slate-700 dark:text-slate-300">
          <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-clay-500" />
          <span className="text-justify">{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function Callout({ title, children, tone = 'lab' }) {
  const tones = {
    lab: 'border-lab-300 bg-lab-50 dark:border-lab-700 dark:bg-lab-900/40',
    clay: 'border-clay-400 bg-[#fdf1e9] dark:border-clay-600 dark:bg-clay-600/15',
  }
  return (
    <div className={`rounded-xl border p-3 ${tones[tone]}`}>
      {title && (
        <div className="mb-1 text-[13px] font-bold text-lab-800 dark:text-lab-200">{title}</div>
      )}
      <div className="text-[13px] leading-7 text-slate-700 dark:text-slate-300">{children}</div>
    </div>
  )
}

export function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <Reveal className="mb-2">
      {eyebrow && (
        <div className="mb-1 text-[11px] font-bold tracking-wide text-clay-600 dark:text-clay-400">
          {eyebrow}
        </div>
      )}
      <h1 className="text-2xl font-bold text-lab-900 dark:text-lab-200 sm:text-3xl">{title}</h1>
      {subtitle && (
        <p className="mt-1 text-[12px] text-slate-500 dark:text-slate-400">{subtitle}</p>
      )}
      <div className="mt-3 h-px w-16 bg-clay-500" />
    </Reveal>
  )
}

const ORDER = [
  { to: '/microscopy', key: 'microscopy' },
  { to: '/stagnant-waters', key: 'stagnantWaters' },
  { to: '/sponges-cnidaria', key: 'spongesCnidaria' },
  { to: '/fish', key: 'fish' },
  { to: '/amphibians', key: 'amphibians' },
  { to: '/reptiles', key: 'reptiles' },
  { to: '/mammals', key: 'mammals' },
  { to: '/simulations', key: 'simulations' },
]

export function NextPrev() {
  const { pathname } = useLocation()
  const idx = ORDER.findIndex((o) => o.to === pathname)
  const prev = idx > 0 ? ORDER[idx - 1] : null
  const next = idx >= 0 && idx < ORDER.length - 1 ? ORDER[idx + 1] : null

  return (
    <div className="mt-10 flex items-stretch gap-3 border-t border-[#e4dcd0] pt-4 dark:border-slate-700">
      {next && (
        <Link
          to={next.to}
          className="flex-1 rounded-xl bg-lab-700 px-4 py-3 text-white shadow-sm transition active:scale-[0.99] dark:bg-lab-600"
        >
          <div className="text-[10px] opacity-80">{ui.next}</div>
          <div className="text-sm font-bold">{ui[next.key]}</div>
        </Link>
      )}
      {prev && (
        <Link
          to={prev.to}
          className="flex-1 rounded-xl border border-[#e4dcd0] bg-white px-4 py-3 text-left text-ink transition active:scale-[0.99] dark:border-slate-700 dark:bg-white/5 dark:text-slate-200"
        >
          <div className="text-[10px] text-slate-500 dark:text-slate-400">{ui.prev}</div>
          <div className="text-sm font-bold">{ui[prev.key]}</div>
        </Link>
      )}
    </div>
  )
}

export function Disclaimer() {
  return (
    <div className="mt-3 flex items-start gap-2 rounded-xl border border-dashed border-clay-400 bg-[#fdf6ee] p-3 text-[12px] leading-6 text-clay-600 dark:border-clay-600 dark:bg-clay-600/10 dark:text-clay-400">
      <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="9" />
        <path strokeLinecap="round" d="M12 8h.01M11 12h1v4h1" />
      </svg>
      <span>{ui.disclaimer}</span>
    </div>
  )
}
