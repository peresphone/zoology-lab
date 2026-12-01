import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import content from '../content.json'
import { PageHeader, SectionTitle, SubTitle, Paragraph, Reveal, Card, BulletList, Callout, NextPrev } from '../components/ui'

const c = content.fish

function FishSVG({ active, onSelect }) {
  const reduce = useReducedMotion()
  const spot = (id, x, y, label) => (
    <g key={id} onClick={() => onSelect(id)} className="cursor-pointer">
      <circle cx={x} cy={y} r={active===id?11:8} fill={active===id?'#c56f42':'rgba(43,153,131,0.4)'} stroke={active===id?'#8d4a26':'#2b9983'} strokeWidth="1.6" />
      <circle cx={x} cy={y} r={16} fill="transparent" />
    </g>
  )
  return (
    <svg viewBox="0 0 320 130" className="h-auto w-full">
      <motion.g animate={reduce?{}:{ y: [0, -3, 0] }} transition={reduce?{}:{ duration: 3, repeat: Infinity }}>
        <ellipse cx="160" cy="65" rx="105" ry="34" fill="rgba(43,153,131,0.16)" stroke="#2b9983" strokeWidth="2" />
        <path d="M262 65 l34 -22 v44 z" fill="rgba(197,111,66,0.35)" stroke="#c56f42" strokeWidth="2" />
        <path d="M150 33 l26 -14 6 16 z" fill="rgba(197,111,66,0.35)" stroke="#c56f42" strokeWidth="1.6" />
        <path d="M170 97 l20 12 4 -14 z" fill="rgba(197,111,66,0.35)" stroke="#c56f42" strokeWidth="1.6" />
        <path d="M120 60 q18 -8 30 2 q-14 10 -30 -2" fill="none" stroke="#2b9983" strokeWidth="1.6" />
        <circle cx="82" cy="58" r="6" fill="#1d2a2b" />
        <path d="M96 52 q8 6 0 14" fill="none" stroke="#c56f42" strokeWidth="2" />
        <path d="M150 40 q10 25 0 50 M175 38 q10 27 0 54 M200 38 q10 27 0 54" stroke="#8aa9bd" strokeWidth="1" fill="none" opacity="0.7" />
      </motion.g>
      {spot('head', 82, 80, '')}
      {spot('body', 165, 88, '')}
      {spot('tail', 272, 88, '')}
    </svg>
  )
}

export default function Fish() {
  const [part, setPart] = useState('head')
  const [scale, setScale] = useState(0)
  const [fin, setFin] = useState(0)
  const [tail, setTail] = useState(0)
  const partObj = c.parts.find((p) => p.id === part)

  return (
    <div>
      <PageHeader eyebrow="بخش ۴" title={c.title} />

      <SectionTitle>{c.introTitle}</SectionTitle>
      <Reveal><Card><Paragraph>{c.introText}</Paragraph></Card></Reveal>

      <SectionTitle>{c.partsTitle}</SectionTitle>
      <SubTitle>{c.partsSubtitle}</SubTitle>
      <Reveal><Card><Paragraph>{c.partsText}</Paragraph></Card></Reveal>
      <Reveal>
        <Card>
          <FishSVG active={part} onSelect={setPart} />
          <div className="mb-2 flex gap-1.5">
            {c.parts.map((p) => (
              <button key={p.id} onClick={() => setPart(p.id)}
                className={`flex-1 rounded-lg py-1.5 text-[12px] font-bold transition ${part===p.id?'bg-lab-700 text-white':'bg-[#f1ede2] text-slate-600 dark:bg-white/5 dark:text-slate-300'}`}>
                {p.name}
              </button>
            ))}
          </div>
          <div className="rounded-xl bg-[#f7f4ec] p-2.5 dark:bg-white/5">
            <div className="text-[13px] font-bold text-lab-800 dark:text-lab-200">{partObj.name}</div>
            <div className="text-[12px] text-slate-600 dark:text-slate-300">{partObj.desc}</div>
          </div>
          <Paragraph>{c.operculumText}</Paragraph>
        </Card>
      </Reveal>

      <SectionTitle>{c.skinTitle}</SectionTitle>
      <Reveal><Card>
        <Paragraph>{c.skinText}</Paragraph>
        <div className="mt-2 flex gap-1.5 overflow-x-auto pb-1">
          {c.scales.map((s, i) => (
            <button key={s.id} onClick={() => setScale(i)}
              className={`min-w-[110px] flex-1 rounded-xl border p-2 text-[11px] transition ${scale===i?'border-clay-500 bg-[#fdf1e9] dark:bg-clay-600/15':'border-[#e4dcd0] dark:border-slate-700'}`}>
              <svg viewBox="0 0 60 40" className="mx-auto h-8 w-14">
                {s.id==='placoid' && <g>{[0,1,2].map(r=>[0,1,2].map(col=><g key={col}><path d={`M${10+col*14} ${8+r*10} l5 -6 5 6 z`} fill="#94a3b8" stroke="#475569"/><line x1={15+col*14} y1={8+r*10} x2={15+col*14} y2={14+r*10} stroke="#475569"/></g>))}</g>}
                {s.id==='ganoid' && <g>{[0,1,2].map(r=>[0,1,2,3].map(col=><rect key={col} x={6+col*12} y={5+r*10} width="11" height="9" fill="#c9b896" stroke="#7c6a4d"/>))}</g>}
                {s.id==='cycloid' && <g>{[0,1,2].map(r=>[0,1,2].map(col=><circle key={col} cx={12+col*14} cy={10+r*10} r="6" fill="#bcd3de" stroke="#5b7d94"/>))}</g>}
                {s.id==='ctenoid' && <g>{[0,1,2].map(r=>[0,1,2].map(col=><g key={col}><circle cx={12+col*14} cy={10+r*10} r="6" fill="#e3c9a8" stroke="#8d5a2b"/>{[0,1,2].map(k=><line key={k} x1={14+col*14+k*2} y1={14+r*10} x2={16+col*14+k*2} y2={18+r*10} stroke="#8d5a2b"/>)}</g>))}</g>}
              </svg>
              <div className="mt-1 font-bold">{s.name}</div>
            </button>
          ))}
        </div>
        <div className="mt-2 rounded-xl bg-[#f7f4ec] p-2.5 dark:bg-white/5">
          <div className="text-[13px] font-bold">{c.scales[scale].name}</div>
          <div className="text-[12px] text-slate-600 dark:text-slate-300">{c.scales[scale].desc}</div>
        </div>
        <div className="mt-2"><Callout tone="clay">{c.noteText}</Callout></div>
      </Card></Reveal>

      <SectionTitle>{c.finsTitle}</SectionTitle>
      <Reveal><Card>
        <Paragraph>{c.finsText}</Paragraph>
        <div className="mt-2 flex gap-1.5">
          {c.fins.map((f, i) => (
            <button key={f.id} onClick={() => setFin(i)}
              className={`flex-1 rounded-lg py-2 text-[12px] font-bold transition ${fin===i?'bg-lab-700 text-white':'bg-[#f1ede2] dark:bg-white/5'}`}>
              {f.name}
            </button>
          ))}
        </div>
        <div className="mt-2 text-[12px] leading-7 text-slate-600 dark:text-slate-300">{c.fins[fin].desc}</div>
      </Card></Reveal>

      <SectionTitle>{c.tailFinsTitle}</SectionTitle>
      <Reveal><Card>
        <div className="grid grid-cols-3 gap-1.5">
          {c.tailFins.map((t, i) => (
            <button key={t.id} onClick={() => setTail(i)}
              className={`rounded-xl border p-2 text-center transition ${tail===i?'border-clay-500 bg-[#fdf1e9] dark:bg-clay-600/15':'border-[#e4dcd0] dark:border-slate-700'}`}>
              <svg viewBox="0 0 60 50" className="mx-auto h-10 w-12">
                {t.id==='homocercal' && <path d="M8 25 h28 l16 -14 v28 z" fill="rgba(43,153,131,0.3)" stroke="#2b9983" strokeWidth="2" />}
                {t.id==='heterocercal' && <path d="M8 28 h28 l16 -22 v30 l-16 6 z" fill="rgba(43,153,131,0.3)" stroke="#2b9983" strokeWidth="2" />}
                {t.id==='protocercal' && <ellipse cx="34" cy="25" rx="16" ry="14" fill="rgba(43,153,131,0.3)" stroke="#2b9983" strokeWidth="2" />}
              </svg>
              <div className="text-[11px] font-bold">{t.name}</div>
            </button>
          ))}
        </div>
        <div className="mt-2 text-[12px] leading-7 text-slate-600 dark:text-slate-300">{c.tailFins[tail].desc}</div>
      </Card></Reveal>

      <SectionTitle>{c.digestTitle}</SectionTitle>
      <Reveal><Card>
        <SubTitle>{c.digestSubtitle}</SubTitle>
        <Paragraph>{c.digestText}</Paragraph>
        <SubTitle>{c.circulationTitle}</SubTitle>
        <Paragraph>{c.circulationText}</Paragraph>
        <SubTitle>{c.respirationTitle}</SubTitle>
        <Paragraph>{c.respirationText}</Paragraph>
        <SubTitle>{c.swimBladderTitle}</SubTitle>
        <Paragraph>{c.swimBladderText}</Paragraph>
        <SubTitle>{c.excretoryTitle}</SubTitle>
        <Paragraph>{c.excretoryText}</Paragraph>
        <SubTitle>{c.brainTitle}</SubTitle>
        <Paragraph>{c.brainText}</Paragraph>
      </Card></Reveal>

      <SectionTitle>{c.reproTitle}</SectionTitle>
      <Reveal><Card>
        <Paragraph>{c.reproText}</Paragraph>
        <BulletList items={c.reproItems} className="mt-2" />
      </Card></Reveal>

      <SectionTitle>{c.conclusionTitle}</SectionTitle>
      <Reveal><Card><Paragraph>{c.conclusion}</Paragraph></Card></Reveal>

      <NextPrev />
    </div>
  )
}
