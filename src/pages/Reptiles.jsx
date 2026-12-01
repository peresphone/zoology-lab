import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import content from '../content.json'
import { PageHeader, SectionTitle, Paragraph, Reveal, Card, BulletList, NextPrev } from '../components/ui'

const c = content.reptiles

function SnakeCard({ item, index }) {
  const [flipped, setFlipped] = useState(false)
  const reduce = useReducedMotion()

  return (
    <Reveal delay={index * 0.04}>
      <button
        onClick={() => setFlipped((v) => !v)}
        className="relative h-[132px] w-full text-right [perspective:800px]"
        aria-pressed={flipped}
      >
        <motion.div
          className="relative h-full w-full [transform-style:preserve-3d]"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: reduce ? 0 : 0.5 }}
        >
          <div className="absolute inset-0 flex flex-col justify-between rounded-2xl bg-gradient-to-br from-lab-800 to-lab-600 p-3 text-white [backface-visibility:hidden]">
            <svg viewBox="0 0 24 24" className="h-5 w-5 opacity-80" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path strokeLinecap="round" d="M4 18c4-9 12-9 16 0M8 10a2 2 0 100-4 2 2 0 000 4z" />
            </svg>
            <div>
              <div className="text-[10px] opacity-75">ویژگی {index + 1}</div>
              <div className="text-[13px] font-bold leading-snug">{item.title}</div>
            </div>
          </div>
          <div className="absolute inset-0 flex items-center rounded-2xl border border-clay-400 bg-[#fdf6ee] p-3 [backface-visibility:hidden] [transform:rotateY(180deg)] dark:border-clay-600 dark:bg-clay-600/15">
            <p className="text-justify text-[11px] leading-6 text-ink dark:text-slate-200">{item.text}</p>
          </div>
        </motion.div>
      </button>
    </Reveal>
  )
}

export default function Reptiles() {
  return (
    <div>
      <PageHeader eyebrow="بخش ۶" title={c.title} />

      <Reveal><Card><Paragraph>{c.introText}</Paragraph></Card></Reveal>

      <SectionTitle>{c.morphologyTitle}</SectionTitle>
      <Reveal><Card><BulletList items={c.morphology} /></Card></Reveal>

      <SectionTitle>{c.digestTitle}</SectionTitle>
      <Reveal><Card><Paragraph>{c.digestText}</Paragraph></Card></Reveal>

      <SectionTitle>{c.circulationTitle}</SectionTitle>
      <Reveal><Card><Paragraph>{c.circulationText}</Paragraph></Card></Reveal>

      <SectionTitle>{c.respirationTitle}</SectionTitle>
      <Reveal><Card><Paragraph>{c.respirationText}</Paragraph></Card></Reveal>

      <SectionTitle>{c.kidneysTitle}</SectionTitle>
      <Reveal><Card><Paragraph>{c.kidneysText}</Paragraph></Card></Reveal>

      <SectionTitle>{c.nervousTitle}</SectionTitle>
      <Reveal><Card><Paragraph>{c.nervousText}</Paragraph></Card></Reveal>

      <SectionTitle>{c.reproTitle}</SectionTitle>
      <Reveal><Card><Paragraph>{c.reproText}</Paragraph></Card></Reveal>

      <SectionTitle>{c.snakeTitle}</SectionTitle>
      <p className="mb-2 text-[11px] text-slate-500 dark:text-slate-400">برای دیدن متن هر مورد، روی کارت بزنید</p>
      <div className="grid grid-cols-2 gap-2">
        {c.snakeItems.map((item, i) => (
          <SnakeCard key={item.id} item={item} index={i} />
        ))}
      </div>

      <NextPrev />
    </div>
  )
}
