import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import content from '../content.json'
import { Reveal } from '../components/ui'

const ui = content.ui

const SECTIONS = [
  { to: '/microscopy', key: 'microscopy', n: 1, hint: 'اجزا، بزرگ‌نمایی، تنظیم، جابه‌جایی، روغن عدسی' },
  { to: '/stagnant-waters', key: 'stagnantWaters', n: 2, hint: 'آمیب، اوگلنا، پارامسی، روش کار' },
  { to: '/sponges-cnidaria', key: 'spongesCnidaria', n: 3, hint: 'سه لایه، کانال‌ها، پولیپ و مدوزا' },
  { to: '/fish', key: 'fish', n: 4, hint: 'بدن، فلس، باله، اندام‌های داخلی' },
  { to: '/amphibians', key: 'amphibians', n: 5, hint: 'ویژگی‌ها، جدول اختلاف، اندام‌های داخلی' },
  { to: '/reptiles', key: 'reptiles', n: 6, hint: 'دستگاه‌ها و تشخیص مار سمی' },
  { to: '/mammals', key: 'mammals', n: 7, hint: 'شکل خارجی و اندام‌های داخلی موش' },
]

const SIMS = [
  { to: '/simulations', title: 'تشریح موش آزمایشگاهی', sub: 'نژاد سوری – ۵ مرحله برش، ۲۶ اندام' },
  { to: '/simulations', title: 'تشریح قورباغه', sub: 'انتخاب جنسیت نر/ماده' },
  { to: '/simulations', title: 'تشریح قزل‌آلا', sub: 'گوارش، قلب دوحفره‌ای، آبشش، کیسه شنا' },
]

export default function Home() {
  const reduce = useReducedMotion()

  return (
    <div>
      <motion.section
        initial={reduce ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-3xl border border-[#e4dcd0] bg-gradient-to-br from-lab-800 via-lab-700 to-lab-600 p-6 text-white shadow-lg sm:p-8"
      >
        <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 right-0 h-48 w-48 rounded-full bg-clay-500/25 blur-2xl" />

        <div className="relative">
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-clay-400" />
            {content.meta.siteSubtitle}
          </div>
          <h1 className="text-2xl font-bold leading-tight sm:text-3xl">
            آزمایشگاه مبانی
            <br />
            زیست‌شناسی جانوری
          </h1>
          <p className="mt-2 text-[13px] leading-7 text-white/85">
            متن کامل جزوه، همراه با شکل‌های تعاملی و سه شبیه‌ساز تشریح
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              to="/microscopy"
              className="rounded-xl bg-white px-4 py-2 text-[13px] font-bold text-lab-800 shadow-sm transition active:scale-95"
            >
              شروع مطالعه
            </Link>
            <Link
              to="/simulations"
              className="rounded-xl border border-white/40 bg-white/10 px-4 py-2 text-[13px] font-bold text-white backdrop-blur transition active:scale-95"
            >
              شبیه‌سازهای تشریح
            </Link>
          </div>
          <div className="mt-4 text-[11px] text-white/70">{content.meta.author}</div>
        </div>
      </motion.section>

      <h2 className="section-title">فهرست بخش‌ها</h2>
      <div className="grid gap-2 sm:grid-cols-2">
        {SECTIONS.map((s, i) => (
          <Reveal key={s.to} delay={i * 0.03}>
            <Link
              to={s.to}
              className="group flex items-center gap-3 rounded-2xl border border-[#e4dcd0] bg-white p-3 transition hover:border-lab-400 hover:shadow-sm dark:border-slate-700 dark:bg-[#151d24]"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-lab-100 text-[13px] font-bold text-lab-700 dark:bg-lab-700/40 dark:text-lab-200">
                {s.n}
              </span>
              <span className="min-w-0">
                <span className="block text-[14px] font-bold text-ink dark:text-slate-100">{ui[s.key]}</span>
                <span className="block truncate text-[11px] text-slate-500 dark:text-slate-400">{s.hint}</span>
              </span>
              <svg viewBox="0 0 24 24" className="ms-auto h-4 w-4 shrink-0 text-slate-300 transition group-hover:text-lab-500 dark:text-slate-600" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 6l-6 6 6 6" />
              </svg>
            </Link>
          </Reveal>
        ))}
      </div>

      <h2 className="section-title">شبیه‌سازهای تشریح</h2>
      <div className="grid gap-2">
        {SIMS.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.04}>
            <Link
              to={s.to}
              className="block rounded-2xl border border-clay-400/50 bg-[#fdf6ee] p-3 transition hover:shadow-sm dark:border-clay-600/50 dark:bg-clay-600/10"
            >
              <div className="text-[14px] font-bold text-clay-600 dark:text-clay-400">{s.title}</div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">{s.sub}</div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
