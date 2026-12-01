import { useState } from 'react'
import content from '../content.json'
import DissectionSim from '../components/dissection/DissectionSim'
import { SUBJECTS } from '../data/dissection'
import { PageHeader, SectionTitle, Paragraph, Reveal, Card, Disclaimer } from '../components/ui'

const ui = content.ui

const TABS = [
  { id: 'mouse', label: 'موش آزمایشگاهی' },
  { id: 'frog', label: 'قورباغه' },
  { id: 'fish', label: 'قزل‌آلا' },
]

export default function Simulations() {
  const [tab, setTab] = useState('mouse')
  const subject = SUBJECTS[tab]

  return (
    <div>
      <PageHeader eyebrow="تعاملی" title={ui.simulations} subtitle="سه شبیه‌ساز تشریح بر پایه متن جزوه" />

      <div className="mb-3 flex gap-1.5 overflow-x-auto">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`whitespace-nowrap rounded-xl px-3 py-2 text-[12px] font-bold transition ${
              tab === t.id
                ? 'bg-lab-700 text-white shadow-sm dark:bg-lab-500'
                : 'border border-[#e4dcd0] bg-white text-slate-600 dark:border-slate-700 dark:bg-white/5 dark:text-slate-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <Card>
        <div className="mb-2">
          <div className="text-[15px] font-bold text-lab-900 dark:text-lab-200">{subject.title}</div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">{subject.subtitle}</div>
        </div>
        <DissectionSim key={tab} subjectId={tab} />
        <Disclaimer />
      </Card>

      {subject.genericSteps && (
        <Reveal>
          <div className="mt-3 rounded-xl border border-dashed border-clay-400 bg-[#fdf6ee] p-3 text-[11px] leading-6 text-clay-600 dark:border-clay-600 dark:bg-clay-600/10 dark:text-clay-400">
            {ui.notInNote}: مراحل برش این شبیه‌ساز ساده‌سازی شده‌اند؛ متن علمی اندام‌های داخلی دقیقاً از بخش «اندام‌های داخلی» جزوه گرفته شده است.
          </div>
        </Reveal>
      )}

      <SectionTitle>یادآوری</SectionTitle>
      <Reveal>
        <Card>
          <Paragraph>
            هر اندام را که انتخاب کنید، متن همان اندام از جزوه در پنل کنار نمایش داده می‌شود. شمارنده بالای بوم تعداد
            اندام‌های کشف‌شده را نشان می‌دهد و پس از کشف چند اندام، آزمونک نام‌گذاری فعال می‌شود.
          </Paragraph>
        </Card>
      </Reveal>
    </div>
  )
}
