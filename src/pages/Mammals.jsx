import { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import content from '../content.json'
import { PageHeader, SectionTitle, Paragraph, Reveal, Card, NextPrev } from '../components/ui'

const c = content.mammals

const GROUPS = ['گوارش', 'تنفس', 'گردش خون', 'ادراری', 'تناسلی نر', 'تناسلی ماده']

export default function Mammals() {
  const [gender, setGender] = useState('male')
  const reduce = useReducedMotion()

  const organs = useMemo(
    () => c.organs.filter((o) => !o.gender || o.gender === gender),
    [gender]
  )

  const grouped = useMemo(() => {
    const g = {}
    organs.forEach((o) => {
      if (!g[o.group]) g[o.group] = []
      g[o.group].push(o)
    })
    return g
  }, [organs])

  return (
    <div>
      <PageHeader eyebrow="بخش ۷" title={c.title} />

      <Reveal><Card><Paragraph>{c.introText}</Paragraph></Card></Reveal>

      <SectionTitle>{c.morphTitle}</SectionTitle>
      <Reveal><Card>
        <Paragraph>{c.morphText}</Paragraph>
        <svg viewBox="0 0 300 120" className="mt-3 h-auto w-full">
          <motion.g animate={reduce ? {} : { x: [0, 5, 0] }} transition={reduce ? {} : { duration: 4, repeat: Infinity }}>
            <ellipse cx="150" cy="66" rx="82" ry="30" fill="rgba(220,220,225,0.55)" stroke="#94a3b8" strokeWidth="2" />
            <circle cx="72" cy="58" r="18" fill="rgba(220,220,225,0.75)" stroke="#94a3b8" strokeWidth="2" />
            <path d="M58 44 q-6 -12 8 -12 q4 8 -2 12" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.5" />
            <circle cx="66" cy="55" r="3.2" fill="#c0392b" />
            <path d="M232 66 q42 -6 52 22" fill="none" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
            <path d="M120 92 q10 14 22 6 M170 92 q10 14 22 6" fill="none" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
            <path d="M96 44 q10 -10 22 -2" fill="none" stroke="#94a3b8" strokeWidth="2" />
          </motion.g>
        </svg>
      </Card></Reveal>

      <SectionTitle>{c.dissectionIntroTitle}</SectionTitle>
      <Reveal><Card><Paragraph>{c.dissectionIntro}</Paragraph></Card></Reveal>

      <SectionTitle>{c.organsTitle}</SectionTitle>
      <div className="mb-2 flex gap-1.5">
        {[['male', 'نر'], ['female', 'ماده']].map(([g, l]) => (
          <button
            key={g}
            onClick={() => setGender(g)}
            className={`flex-1 rounded-lg py-2 text-[12px] font-bold transition ${
              gender === g ? 'bg-clay-500 text-white' : 'bg-[#f1ede2] text-slate-600 dark:bg-white/5 dark:text-slate-300'
            }`}
          >
            {l}
          </button>
        ))}
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {GROUPS.filter((g) => grouped[g]).map((g, gi) => (
          <Reveal key={g} delay={gi * 0.03}>
            <Card>
              <div className="mb-1.5 border-b border-[#e4dcd0] pb-1 text-[12px] font-bold text-clay-600 dark:border-slate-700 dark:text-clay-400">
                {g}
              </div>
              <ul className="space-y-1.5">
                {grouped[g].map((o) => (
                  <li key={o.id} className="text-[12px] leading-6 text-slate-700 dark:text-slate-300">
                    <span className="font-bold text-lab-800 dark:text-lab-200">{o.label}: </span>
                    {o.text}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>

      <NextPrev />
    </div>
  )
}
