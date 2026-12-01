import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import content from '../content.json'
import { PageHeader, SectionTitle, Paragraph, Reveal, Card, BulletList, Callout, NextPrev } from '../components/ui'

const c = content.spongesCnidaria

function SpongeSVG({ type }) {
  const reduce = useReducedMotion()
  return (
    <svg viewBox="0 0 200 150" className="h-36 w-full">
      {type === 'ascon' && (<>
        <path d="M70 20 h60 v100 h-60 z" fill="rgba(43,153,131,0.15)" stroke="#2b9983" strokeWidth="2" />
        <line x1="100" y1="20" x2="100" y2="120" stroke="#c56f42" strokeWidth="3" strokeDasharray="5 4" />
        <ellipse cx="100" cy="20" rx="30" ry="6" fill="none" stroke="#2b9983" strokeWidth="2" />
      </>)}
      {type === 'sycon' && (<>
        <path d="M60 20 h80 v100 h-80 z" fill="rgba(43,153,131,0.15)" stroke="#2b9983" strokeWidth="2" />
        {[45, 70, 95].map((y) => (
          <g key={y}>
            <rect x="60" y={y} width="28" height="14" fill="rgba(197,111,66,0.25)" stroke="#c56f42" />
            <rect x="112" y={y} width="28" height="14" fill="rgba(197,111,66,0.25)" stroke="#c56f42" />
          </g>
        ))}
        <line x1="100" y1="20" x2="100" y2="120" stroke="#c56f42" strokeWidth="3" />
      </>)}
      {type === 'leucon' && (<>
        <ellipse cx="100" cy="75" rx="60" ry="52" fill="rgba(43,153,131,0.15)" stroke="#2b9983" strokeWidth="2" />
        {[[70,60],[100,50],[130,60],[75,85],[105,80],[130,88],[85,105],[115,105]].map(([x,y],i)=>(
          <circle key={i} cx={x} cy={y} r="10" fill="rgba(197,111,66,0.25)" stroke="#c56f42" strokeWidth="1.4" />
        ))}
        {!reduce && [0,1,2].map((i)=>(
          <motion.circle key={i} cx="100" cy="75" r="6" fill="none" stroke="#2b9983" strokeWidth="1.4"
            animate={{ r: [6, 46], opacity: [0.9, 0] }} transition={{ duration: 2.4, repeat: Infinity, delay: i*0.8 }} />
        ))}
      </>)}
    </svg>
  )
}

function WaterFlow() {
  const reduce = useReducedMotion()
  return (
    <svg viewBox="0 0 220 120" className="h-28 w-full">
      <path d="M20 60 h60 l20 -18 v36 z" fill="rgba(43,153,131,0.2)" stroke="#2b9983" strokeWidth="2" />
      {[0,1,2].map((i)=>(
        <motion.circle key={i} cx="30" cy="60" r="3.4" fill="#2b9983"
          animate={reduce?{}:{ cx: [30, 170], opacity: [0,1,1,0] }}
          transition={reduce?{}:{ duration: 2.6, repeat: Infinity, delay: i*0.85, ease:'linear' }} />
      ))}
      <path d="M110 30 h60 v60 h-60" fill="none" stroke="#c56f42" strokeWidth="1.6" strokeDasharray="4 4" />
      <text x="140" y="62" fontSize="9" textAnchor="middle" fill="currentColor">اسپونگوسل</text>
      <path d="M170 60 h30" stroke="#2b9983" strokeWidth="2" />
      <text x="196" y="52" fontSize="9" textAnchor="middle" fill="currentColor">اسکولوم</text>
    </svg>
  )
}

export default function SpongesCnidaria() {
  const [canal, setCanal] = useState('ascon')
  const [form, setForm] = useState('polyp')
  const canalObj = c.canals.find((k) => k.id === canal)
  const formObj = c.forms.find((f) => f.id === form)

  return (
    <div>
      <PageHeader eyebrow="بخش ۳" title={c.title} />

      <SectionTitle>{c.spongesTitle}</SectionTitle>
      <Reveal><Card>
        <Paragraph>{c.spongesGeneralText}</Paragraph>
        <div className="mt-3"><WaterFlow /></div>
        <p className="text-center text-[11px] text-slate-500 dark:text-slate-400">ورود آب از سوراخ‌های ریز ← اسپونگوسل ← خروج از اسکولوم</p>
      </Card></Reveal>

      <SectionTitle>{c.structureTitle}</SectionTitle>
      <Reveal><Card>
        <Paragraph>{c.structureText}</Paragraph>
        <div className="mt-2 grid gap-2">
          {c.layers.map((l) => (
            <div key={l.id} className="rounded-xl bg-[#f7f4ec] p-2.5 dark:bg-white/5">
              <div className="text-[13px] font-bold text-lab-800 dark:text-lab-200">{l.name}</div>
              <div className="text-[12px] leading-7 text-slate-600 dark:text-slate-300">{l.desc}</div>
            </div>
          ))}
        </div>
      </Card></Reveal>

      <SectionTitle>{c.canalsTitle}</SectionTitle>
      <Reveal><Card>
        <div className="mb-2 flex gap-1.5">
          {c.canals.map((k) => (
            <button key={k.id} onClick={() => setCanal(k.id)}
              className={`flex-1 rounded-lg py-1.5 text-[11px] font-bold transition ${canal===k.id?'bg-lab-700 text-white':'bg-[#f1ede2] text-slate-600 dark:bg-white/5 dark:text-slate-300'}`}>
              {k.name.split(' (')[0]}
            </button>
          ))}
        </div>
        <SpongeSVG type={canal} />
        <div className="text-center text-[13px] font-bold text-lab-800 dark:text-lab-200">{canalObj.name}</div>
        <div className="text-center text-[12px] text-slate-600 dark:text-slate-300">{canalObj.desc}</div>
      </Card></Reveal>

      <SectionTitle>{c.reproTitle}</SectionTitle>
      <Reveal><Card><BulletList items={c.reproItems} /></Card></Reveal>

      <SectionTitle>{c.cnidariaTitle}</SectionTitle>
      <Reveal><Card><Paragraph>{c.cnidariaGeneralText}</Paragraph></Card></Reveal>

      <SectionTitle>{c.cnidariaStructureTitle}</SectionTitle>
      <Reveal><Card>
        <Paragraph>{c.cnidariaStructureText}</Paragraph>
        <div className="mt-2 grid gap-2">
          {c.cnidariaLayers.map((l) => (
            <div key={l.id} className="rounded-xl bg-[#f7f4ec] p-2.5 dark:bg-white/5">
              <div className="text-[13px] font-bold text-lab-800 dark:text-lab-200">{l.name}</div>
              <div className="text-[12px] text-slate-600 dark:text-slate-300">{l.desc}</div>
            </div>
          ))}
        </div>
      </Card></Reveal>

      <SectionTitle>{c.formsTitle}</SectionTitle>
      <Reveal><Card>
        <div className="mb-2 flex gap-1.5">
          {c.forms.map((f) => (
            <button key={f.id} onClick={() => setForm(f.id)}
              className={`flex-1 rounded-lg py-1.5 text-[12px] font-bold transition ${form===f.id?'bg-clay-500 text-white':'bg-[#f1ede2] text-slate-600 dark:bg-white/5 dark:text-slate-300'}`}>
              {f.name.split(' (')[0]}
            </button>
          ))}
        </div>
        <svg viewBox="0 0 220 110" className="h-28 w-full">
          {form === 'polyp' ? (
            <g>
              <rect x="95" y="45" width="30" height="55" rx="6" fill="rgba(197,111,66,0.25)" stroke="#c56f42" strokeWidth="2" />
              {[80,92,104,116,128].map((x,i)=>(
                <motion.line key={i} x1={x} y1="45" x2={x} y2="22" stroke="#2b9983" strokeWidth="2.2" strokeLinecap="round"
                  animate={{ y2: [22, 16, 22] }} transition={{ duration: 1.8, repeat: Infinity, delay: i*0.15 }} />
              ))}
              <rect x="70" y="98" width="80" height="8" rx="4" fill="#8a7f6d" />
            </g>
          ) : (
            <g>
              <motion.g animate={{ y: [0, -6, 0] }} transition={{ duration: 2.4, repeat: Infinity }}>
                <path d="M60 55 Q110 0 160 55 Q110 40 60 55" fill="rgba(197,111,66,0.3)" stroke="#c56f42" strokeWidth="2" />
                {[85,100,115,130].map((x,i)=>(
                  <motion.path key={i} d={`M${x} 52 q0 24 -6 34`} fill="none" stroke="#2b9983" strokeWidth="1.8"
                    animate={{ d: [`M${x} 52 q0 24 -6 34`, `M${x} 52 q0 24 6 34`, `M${x} 52 q0 24 -6 34`] }}
                    transition={{ duration: 1.6, repeat: Infinity, delay: i*0.2 }} />
                ))}
              </motion.g>
            </g>
          )}
        </svg>
        <div className="text-center text-[13px] font-bold text-lab-800 dark:text-lab-200">{formObj.name}</div>
        <div className="text-center text-[12px] text-slate-600 dark:text-slate-300">{formObj.desc}</div>
      </Card></Reveal>

      <SectionTitle>{c.classificationTitle}</SectionTitle>
      <Reveal><Card>
        <div className="grid gap-2 sm:grid-cols-2">
          {c.classification.map((k) => (
            <div key={k.id} className="rounded-xl bg-[#f7f4ec] p-2.5 dark:bg-white/5">
              <div className="text-[13px] font-bold text-lab-800 dark:text-lab-200">{k.name}</div>
              <div className="text-[12px] text-slate-600 dark:text-slate-300">{k.desc}</div>
            </div>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {c.examples.map((e) => (
            <span key={e} className="rounded-full bg-lab-100 px-3 py-1 text-[11px] text-lab-700 dark:bg-lab-700/40 dark:text-lab-200">{e}</span>
          ))}
        </div>
      </Card></Reveal>

      <NextPrev />
    </div>
  )
}
