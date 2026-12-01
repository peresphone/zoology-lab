import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import content from '../content.json'
import { PageHeader, SectionTitle, Paragraph, Reveal, NumberedList, Card, BulletList, Callout, NextPrev } from '../components/ui'

const c = content.stagnantWaters

function AmoebaAnim() {
  const reduce = useReducedMotion()
  return (
    <svg viewBox="0 0 200 120" className="h-28 w-full">
      <motion.path
        d="M60 60 C50 30 90 20 110 35 C140 25 160 55 140 75 C150 95 110 110 90 95 C70 105 45 90 60 60 Z"
        fill="rgba(43,153,131,0.25)"
        stroke="#2b9983"
        strokeWidth="2"
        animate={reduce ? {} : { d: [
          'M60 60 C50 30 90 20 110 35 C140 25 160 55 140 75 C150 95 110 110 90 95 C70 105 45 90 60 60 Z',
          'M65 55 C60 30 95 18 115 32 C145 28 165 52 142 72 C152 92 112 108 92 93 C68 102 48 85 65 55 Z',
          'M60 60 C50 30 90 20 110 35 C140 25 160 55 140 75 C150 95 110 110 90 95 C70 105 45 90 60 60 Z',
        ]}}
        transition={reduce ? {} : { duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <circle cx="100" cy="62" r="9" fill="#c56f42" opacity="0.8" />
      <circle cx="122" cy="72" r="5" fill="#8ab" opacity="0.7" />
    </svg>
  )
}

function EuglenaAnim() {
  const reduce = useReducedMotion()
  return (
    <svg viewBox="0 0 200 120" className="h-28 w-full">
      <motion.g animate={reduce ? {} : { x: [0, 26, 0], rotate: [0, 4, 0] }} transition={reduce ? {} : { duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
        <ellipse cx="100" cy="60" rx="46" ry="18" fill="rgba(197,111,66,0.2)" stroke="#c56f42" strokeWidth="2" />
        <motion.path d="M146 60 Q170 50 178 30" fill="none" stroke="#2b9983" strokeWidth="2.4" strokeLinecap="round"
          animate={reduce ? {} : { d: ['M146 60 Q170 50 178 30', 'M146 60 Q168 62 178 78', 'M146 60 Q170 50 178 30'] }}
          transition={reduce ? {} : { duration: 1.6, repeat: Infinity }} />
        <ellipse cx="92" cy="60" rx="18" ry="9" fill="rgba(43,153,131,0.4)" />
        <circle cx="124" cy="58" r="4" fill="#a33" />
      </motion.g>
    </svg>
  )
}

function ParameciumAnim() {
  const reduce = useReducedMotion()
  return (
    <svg viewBox="0 0 200 120" className="h-28 w-full">
      <motion.g animate={reduce ? {} : { x: [0, -22, 0] }} transition={reduce ? {} : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}>
        <ellipse cx="100" cy="60" rx="52" ry="22" fill="rgba(67,180,154,0.18)" stroke="#2b9983" strokeWidth="2" />
        {Array.from({ length: 14 }).map((_, i) => (
          <motion.line key={i}
            x1={58 + i * 6.5} y1={42} x2={58 + i * 6.5} y2={34}
            stroke="#2b9983" strokeWidth="1.6" strokeLinecap="round"
            animate={reduce ? {} : { y2: [34, 29, 34] }}
            transition={reduce ? {} : { duration: 0.7, repeat: Infinity, delay: i * 0.06 }} />
        ))}
        {Array.from({ length: 14 }).map((_, i) => (
          <motion.line key={'b'+i}
            x1={58 + i * 6.5} y1={78} x2={58 + i * 6.5} y2={86}
            stroke="#2b9983" strokeWidth="1.6" strokeLinecap="round"
            animate={reduce ? {} : { y2: [86, 91, 86] }}
            transition={reduce ? {} : { duration: 0.7, repeat: Infinity, delay: i * 0.06 }} />
        ))}
        <ellipse cx="100" cy="60" rx="14" ry="8" fill="none" stroke="#c56f42" strokeWidth="1.6" />
        <circle cx="80" cy="55" r="4" fill="#8ab" opacity="0.8" />
      </motion.g>
    </svg>
  )
}

const ANIMS = { amoeba: AmoebaAnim, euglena: EuglenaAnim, paramecium: ParameciumAnim }

export default function StagnantWaters() {
  const [tab, setTab] = useState('amoeba')
  const Anim = ANIMS[tab]

  return (
    <div>
      <PageHeader eyebrow="بخش ۲" title={c.title} subtitle={c.protozoaTitle} />

      <SectionTitle>{c.goalsTitle}</SectionTitle>
      <Reveal><Card><NumberedList items={c.goals} /></Card></Reveal>

      <SectionTitle>{c.toolsTitle}</SectionTitle>
      <Reveal><Card><BulletList items={c.tools} /></Card></Reveal>

      <SectionTitle>{c.classificationTitle}</SectionTitle>
      <Reveal><Card><Paragraph>{c.classificationText}</Paragraph></Card></Reveal>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {c.classes.map((k, i) => (
          <Reveal key={k.id} delay={i * 0.04}>
            <Card>
              <div className="text-[14px] font-bold text-lab-800 dark:text-lab-200">{k.name}</div>
              <div className="mt-1 text-[12px] leading-7 text-slate-600 dark:text-slate-300">{k.move}</div>
              <div className="text-[12px] leading-7 text-slate-600 dark:text-slate-300">{k.example}</div>
              <div className="text-[12px] leading-7 text-slate-500 dark:text-slate-400">{k.feature}</div>
            </Card>
          </Reveal>
        ))}
      </div>

      <SectionTitle>حرکت هر آغازی</SectionTitle>
      <Reveal>
        <Card>
          <div className="mb-2 flex gap-1.5">
            {[['amoeba','آمیب'],['euglena','اوگلنا'],['paramecium','پارامسی']].map(([id, label]) => (
              <button key={id} onClick={() => setTab(id)}
                className={`flex-1 rounded-lg py-1.5 text-[12px] font-bold transition ${tab===id?'bg-lab-700 text-white':'bg-[#f1ede2] text-slate-600 dark:bg-white/5 dark:text-slate-300'}`}>
                {label}
              </button>
            ))}
          </div>
          <Anim />
          <p className="text-center text-[11px] text-slate-500 dark:text-slate-400">
            {tab==='amoeba' && 'پای کاذب: برآمدگی سیتوپلاسمی، حرکت آهسته'}
            {tab==='euglena' && 'تاژک: موج مارپیچ، شنا رو به جلو'}
            {tab==='paramecium' && 'مژک‌ها: ضربات هماهنگ، شنای سریع'}
          </p>
        </Card>
      </Reveal>

      <SectionTitle>{c.methodTitle}</SectionTitle>
      <Reveal><Card><NumberedList items={c.method} /></Card></Reveal>

      <SectionTitle>{c.observationsTitle}</SectionTitle>
      <div className="grid gap-2">
        {c.observations.map((o, i) => (
          <Reveal key={o.id} delay={i*0.04}>
            <Card>
              <div className="text-[14px] font-bold text-clay-600 dark:text-clay-400">{o.name}</div>
              <div className="text-[13px] leading-7 text-slate-600 dark:text-slate-300">{o.note}</div>
            </Card>
          </Reveal>
        ))}
      </div>

      <SectionTitle>{c.conclusionTitle}</SectionTitle>
      <Reveal><Card><Paragraph>{c.conclusion}</Paragraph></Card></Reveal>

      <NextPrev />
    </div>
  )
}
