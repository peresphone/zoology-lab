import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import content from '../content.json'

const parts = content.microscopy.parts

// مختصات هر بخش روی تصویر شماتیک میکروسکوپ (viewBox 0 0 360 420)
const HOTSPOTS = {
  ocular: { x: 118, y: 40, r: 13 },
  tube: { x: 138, y: 78, r: 13 },
  neck: { x: 205, y: 120, r: 14 },
  nosepiece: { x: 112, y: 125, r: 13 },
  objective: { x: 106, y: 152, r: 12 },
  stage: { x: 128, y: 190, r: 13 },
  stageControls: { x: 214, y: 186, r: 12 },
  condenser: { x: 122, y: 218, r: 11 },
  diaphragm: { x: 122, y: 240, r: 11 },
  lightSource: { x: 128, y: 282, r: 13 },
  base: { x: 170, y: 330, r: 15 },
  coarse: { x: 246, y: 208, r: 13 },
  fine: { x: 268, y: 236, r: 12 },
}

export default function MicroscopeSVG() {
  const [active, setActive] = useState(null)
  const reduce = useReducedMotion()
  const activePart = parts.find((p) => p.id === active)

  return (
    <div className="grid gap-3 md:grid-cols-[1.1fr_1fr]">
      <div className="rounded-2xl border border-[#e4dcd0] bg-white p-2 dark:border-slate-700 dark:bg-[#151d24]">
        <svg viewBox="0 0 360 420" className="h-auto w-full" role="img" aria-label="شمای میکروسکوپ نوری">
          <defs>
            <linearGradient id="bodyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f6f2e6" />
              <stop offset="100%" stopColor="#e2dccd" />
            </linearGradient>
            <linearGradient id="darkGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3c4448" />
              <stop offset="100%" stopColor="#22292d" />
            </linearGradient>
            <radialGradient id="lampGrad">
              <stop offset="0%" stopColor="#ffe9a8" />
              <stop offset="100%" stopColor="#e0b64a" />
            </radialGradient>
          </defs>

          {/* پایه */}
          <path d="M70 345 h180 l14 22 a10 10 0 0 1 -10 12 H62 a10 10 0 0 1 -10 -12 z" fill="url(#bodyGrad)" stroke="#b9b1a0" strokeWidth="1.4" />
          {/* بازو */}
          <path d="M150 320 C150 250 160 200 168 150 L200 142 C196 200 208 260 214 320 z" fill="url(#bodyGrad)" stroke="#b9b1a0" strokeWidth="1.4" />
          {/* سر چرخان */}
          <path d="M120 96 C120 78 140 68 168 68 C196 68 210 84 208 104 L196 128 L128 128 z" fill="url(#bodyGrad)" stroke="#b9b1a0" strokeWidth="1.4" />
          {/* لوله مشاهده */}
          <path d="M108 34 L132 34 L144 96 L118 96 z" fill="url(#bodyGrad)" stroke="#b9b1a0" strokeWidth="1.4" />
          <rect x="105" y="26" width="30" height="10" rx="3" fill="#2f373b" />
          {/* صفحه چرخان عدسی‌ها */}
          <ellipse cx="126" cy="133" rx="56" ry="12" fill="url(#bodyGrad)" stroke="#b9b1a0" strokeWidth="1.2" />
          {/* عدسی‌های شیئی */}
          <rect x="96" y="140" width="18" height="30" rx="4" fill="url(#darkGrad)" stroke="#111" strokeWidth="0.8" />
          <rect x="132" y="140" width="16" height="22" rx="4" fill="url(#darkGrad)" stroke="#111" strokeWidth="0.8" />
          <rect x="152" y="140" width="14" height="16" rx="4" fill="url(#darkGrad)" stroke="#111" strokeWidth="0.8" />

          {/* صفحه نگه‌دارنده نمونه */}
          <rect x="58" y="192" width="132" height="9" rx="3" fill="url(#darkGrad)" />
          <rect x="96" y="176" width="60" height="12" rx="2" fill="rgba(140,190,225,0.55)" stroke="#8aa9bd" strokeWidth="1" />
          {/* پیچ‌های تنظیم محل لام */}
          <rect x="192" y="176" width="46" height="16" rx="4" fill="url(#darkGrad)" />
          {/* کندانسور و دیافراگم */}
          <path d="M104 206 h38 l-6 20 h-26 z" fill="url(#darkGrad)" />
          <ellipse cx="123" cy="230" rx="20" ry="7" fill="url(#darkGrad)" stroke="#111" strokeWidth="0.8" />
          <circle cx="123" cy="230" r="5" fill="url(#lampGrad)" />
          <ellipse cx="123" cy="248" rx="14" ry="5" fill="#40484c" />
          {/* چشمه نور */}
          <rect x="104" y="262" width="40" height="30" rx="6" fill="url(#darkGrad)" />
          <circle cx="124" cy="277" r="9" fill="url(#lampGrad)" opacity="0.95" />
          {/* پیچ‌های فوکوس */}
          <circle cx="246" cy="208" r="18" fill="url(#darkGrad)" stroke="#111" strokeWidth="1" />
          <circle cx="268" cy="238" r="14" fill="url(#darkGrad)" stroke="#111" strokeWidth="1" />
          {[0, 45, 90, 135].map((a) => (
            <line
              key={a}
              x1={246}
              y1={208}
              x2={246 + 17 * Math.cos((a * Math.PI) / 180)}
              y2={208 + 17 * Math.sin((a * Math.PI) / 180)}
              stroke="#8b9499"
              strokeWidth="1.2"
            />
          ))}

          {/* نقاط تعاملی */}
          {parts.map((p) => {
            const h = HOTSPOTS[p.id]
            if (!h) return null
            const isActive = active === p.id
            return (
              <g
                key={p.id}
                onClick={() => setActive(isActive ? null : p.id)}
                onMouseEnter={() => setActive(p.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setActive(isActive ? null : p.id)
                }}
              >
                <circle cx={h.x} cy={h.y} r={h.r + 8} fill="transparent" />
                <motion.circle
                  cx={h.x}
                  cy={h.y}
                  r={h.r}
                  fill={isActive ? '#c56f42' : 'rgba(43,153,131,0.35)'}
                  stroke={isActive ? '#8d4a26' : '#2b9983'}
                  strokeWidth="1.6"
                  animate={reduce ? {} : { opacity: isActive ? 1 : [0.45, 0.85, 0.45] }}
                  transition={reduce ? {} : { duration: 3, repeat: Infinity }}
                />
              </g>
            )
          })}
        </svg>
      </div>

      <div className="flex flex-col gap-2">
        <div className="min-h-[104px] rounded-2xl border border-lab-300 bg-lab-50 p-3 dark:border-lab-700 dark:bg-lab-900/40">
          {activePart ? (
            <motion.div key={activePart.id} initial={reduce ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
              <div className="text-[13px] font-bold text-lab-800 dark:text-lab-200">{activePart.name}</div>
              <div className="mt-1 text-[13px] leading-7 text-slate-700 dark:text-slate-300">{activePart.desc}</div>
            </motion.div>
          ) : (
            <div className="grid h-full place-items-center text-center text-[12px] leading-6 text-slate-500 dark:text-slate-400">
              روی هر نقطه سبز بزنید یا نشانگر را روی آن ببرید
              <br />
              تا نام و کار همان بخش از جزوه نمایش داده شود
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          {parts.map((p) => (
            <button
              key={p.id}
              onClick={() => setActive(active === p.id ? null : p.id)}
              className={`truncate rounded-lg px-2 py-1.5 text-[11px] transition ${
                active === p.id
                  ? 'bg-clay-500 text-white'
                  : 'bg-white text-slate-600 hover:bg-black/5 dark:bg-white/5 dark:text-slate-300'
              }`}
              title={p.name}
            >
              {p.name.split(' (')[0]}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
