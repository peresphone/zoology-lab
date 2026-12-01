import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import content from '../content.json'
import { PageHeader, SectionTitle, SubTitle, Paragraph, Reveal, Card, NumberedList, BulletList, Callout, NextPrev } from '../components/ui'

const c = content.amphibians

export default function Amphibians() {
  const [open, setOpen] = useState(null)
  const reduce = useReducedMotion()

  return (
    <div>
      <PageHeader eyebrow="بخش ۵" title={c.title} />

      <Reveal><Card><Paragraph>{c.introText}</Paragraph></Card></Reveal>

      <SectionTitle>{c.featuresTitle}</SectionTitle>
      <Reveal><Card><NumberedList items={c.features} /></Card></Reveal>

      <SectionTitle>{c.notesTitle}</SectionTitle>
      <Reveal><Card><NumberedList items={c.notes} /></Card></Reveal>

      <SectionTitle>{c.classificationTitle}</SectionTitle>
      <Reveal><Card><BulletList items={c.classification} /></Card></Reveal>

      <SectionTitle>{c.tableTitle}</SectionTitle>
      <Reveal>
        <div className="overflow-hidden rounded-2xl border border-[#e4dcd0] dark:border-slate-700">
          <table className="w-full border-collapse text-[12px]">
            <thead>
              <tr className="bg-lab-700 text-white dark:bg-lab-600">
                {c.tableHead.map((h) => (
                  <th key={h} className="p-2 text-center font-bold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.table.map((row, i) => (
                <motion.tr
                  key={row.row}
                  initial={reduce ? false : { opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.35, delay: i * 0.06 }}
                  className={i % 2 ? 'bg-white dark:bg-[#151d24]' : 'bg-[#faf8f2] dark:bg-white/5'}
                >
                  <td className="border-t border-[#e4dcd0] p-2 text-center font-bold text-clay-600 dark:border-slate-700 dark:text-clay-400">{row.n}</td>
                  <td className="border-t border-[#e4dcd0] p-2 text-center font-bold dark:border-slate-700">{row.row}</td>
                  <td className="border-t border-[#e4dcd0] p-2 text-center dark:border-slate-700">{row.frog}</td>
                  <td className="border-t border-[#e4dcd0] p-2 text-center dark:border-slate-700">{row.toad}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>

      <SectionTitle>{c.organsTitle}</SectionTitle>
      <div className="grid gap-2">
        {c.organs.map((o, i) => (
          <Reveal key={o.id} delay={i * 0.03}>
            <div className="overflow-hidden rounded-2xl border border-[#e4dcd0] bg-white dark:border-slate-700 dark:bg-[#151d24]">
              <button
                onClick={() => setOpen(open === o.id ? null : o.id)}
                className="flex w-full items-center gap-2 p-3 text-right"
              >
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-clay-500/15 text-[12px] font-bold text-clay-600 dark:text-clay-400">
                  {i + 1}
                </span>
                <span className="flex-1 text-[13px] font-bold">{o.label}</span>
                {o.gender && (
                  <span className="rounded-full bg-lab-100 px-2 py-0.5 text-[10px] text-lab-700 dark:bg-lab-700/40 dark:text-lab-200">
                    {o.gender === 'male' ? 'نر' : 'ماده'}
                  </span>
                )}
                <svg viewBox="0 0 24 24" className={`h-4 w-4 shrink-0 transition ${open === o.id ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" d="M6 9l6 6 6-6" />
                </svg>
              </button>
              <motion.div
                initial={false}
                animate={{ height: open === o.id ? 'auto' : 0, opacity: open === o.id ? 1 : 0 }}
                transition={{ duration: reduce ? 0 : 0.28 }}
                className="overflow-hidden"
              >
                <p className="px-3 pb-3 text-justify text-[12px] leading-7 text-slate-600 dark:text-slate-300">{o.text}</p>
              </motion.div>
            </div>
          </Reveal>
        ))}
      </div>

      <NextPrev />
    </div>
  )
}
