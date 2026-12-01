import { useCallback, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { SUBJECTS, QUIZ_POOL } from '../../data/dissection'
import { BodyFor } from './bodies'
import content from '../../content.json'

const ui = content.ui

/* ---------- ابزار برش با کشیدن ---------- */

function distanceToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1
  const dy = y2 - y1
  const len2 = dx * dx + dy * dy
  if (len2 === 0) return Math.hypot(px - x1, py - y1)
  let t = ((px - x1) * dx + (py - y1) * dy) / len2
  t = Math.max(0, Math.min(1, t))
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy))
}

function CutLine({ d, done, progress }) {
  return (
    <g pointerEvents="none">
      <path d={d} stroke="#c56f42" strokeWidth="10" strokeLinecap="round" opacity="0.18" fill="none" />
      <path
        d={d}
        stroke={done ? '#2b9983' : '#c56f42'}
        strokeWidth="2.4"
        strokeDasharray="7 6"
        fill="none"
        strokeLinecap="round"
      />
      {progress > 0 && (
        <path
          d={d}
          stroke="#2b9983"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
          pathLength={1}
          strokeDasharray={`${progress} 1`}
          opacity="0.75"
        />
      )}
    </g>
  )
}

/* ---------- آزمونک کشیدن و رها کردن ---------- */

function Quiz({ subjectId, organs }) {
  const pool = QUIZ_POOL[subjectId] || []
  const reduce = useReducedMotion()
  const labels = useMemo(() => {
    const chosen = pool.map((id) => organs.find((o) => o.id === id)).filter(Boolean).slice(0, 4)
    return chosen.map((o) => ({ id: o.id, label: o.label }))
  }, [pool, organs])

  const [picked, setPicked] = useState(null)
  const [answers, setAnswers] = useState({})
  const [checked, setChecked] = useState(false)

  const score = labels.filter((l) => answers[l.id] === l.label).length

  const place = (orgId) => {
    if (!picked || checked) return
    setAnswers((a) => ({ ...a, [orgId]: picked }))
    setPicked(null)
  }

  return (
    <div className="mt-4 rounded-2xl border border-[#e4dcd0] bg-white p-3 dark:border-slate-700 dark:bg-[#151d24]">
      <div className="mb-2 text-[13px] font-bold text-lab-800 dark:text-lab-200">{ui.quiz}</div>
      <p className="mb-2 text-[11px] leading-6 text-slate-500 dark:text-slate-400">
        نام اندام را انتخاب کنید و سپس روی جایگاه شماره‌دار آن بزنید.
      </p>

      <div className="mb-3 flex flex-wrap gap-1.5">
        {labels.map((l) => (
          <button
            key={l.id}
            onClick={() => setPicked(l.label)}
            disabled={checked || Object.values(answers).includes(l.label)}
            className={`rounded-lg px-2.5 py-1.5 text-[11px] transition ${
              picked === l.label
                ? 'bg-clay-500 text-white'
                : 'bg-[#f1ede2] text-slate-700 disabled:opacity-40 dark:bg-white/5 dark:text-slate-300'
            }`}
          >
            {l.label}
          </button>
        ))}
      </div>

      <div className="space-y-1.5">
        {labels.map((l, i) => {
          const given = answers[l.id]
          const correct = checked && given === l.label
          const wrong = checked && given && given !== l.label
          return (
            <button
              key={l.id}
              onClick={() => place(l.id)}
              className={`flex w-full items-center gap-2 rounded-lg border px-2.5 py-1.5 text-[11px] transition ${
                correct
                  ? 'border-lab-500 bg-lab-50 dark:bg-lab-900/40'
                  : wrong
                    ? 'border-red-400 bg-red-50 dark:bg-red-900/20'
                    : 'border-[#e4dcd0] dark:border-slate-700'
              }`}
            >
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lab-700 text-[10px] font-bold text-white">
                {i + 1}
              </span>
              <span className="flex-1 text-right text-slate-700 dark:text-slate-300">
                {given || '—'}
              </span>
              {checked && <span className="text-slate-400">{l.label}</span>}
            </button>
          )
        })}
      </div>

      <div className="mt-3 flex items-center gap-2">
        {!checked ? (
          <button
            onClick={() => setChecked(true)}
            disabled={Object.keys(answers).length === 0}
            className="rounded-lg bg-lab-700 px-3 py-1.5 text-[12px] font-bold text-white disabled:opacity-40"
          >
            {ui.quizCheck}
          </button>
        ) : (
          <button
            onClick={() => {
              setAnswers({})
              setChecked(false)
            }}
            className="rounded-lg bg-clay-500 px-3 py-1.5 text-[12px] font-bold text-white"
          >
            {ui.quizRetry}
          </button>
        )}
        {checked && (
          <motion.span
            initial={reduce ? false : { scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-[12px] font-bold text-lab-700 dark:text-lab-300"
          >
            {score} از {labels.length} درست
          </motion.span>
        )}
      </div>
    </div>
  )
}

/* ---------- شبیه‌ساز اصلی ---------- */

export default function DissectionSim({ subjectId }) {
  const subject = SUBJECTS[subjectId]
  const reduce = useReducedMotion()

  const [stepIndex, setStepIndex] = useState(0)
  const [cutProgress, setCutProgress] = useState(0)
  const [gender, setGender] = useState('male')
  const [discovered, setDiscovered] = useState([])
  const [selected, setSelected] = useState(null)
  const [dragging, setDragging] = useState(false)

  const svgRef = useRef(null)

  const step = subject.steps[stepIndex]
  const opened = stepIndex >= subject.steps.length
  const stepDone = stepIndex >= subject.steps.length

  const organs = useMemo(
    () => subject.organs.filter((o) => !o.gender || o.gender === gender),
    [subject, gender]
  )

  const completeStep = useCallback(() => {
    setStepIndex((i) => Math.min(i + 1, subject.steps.length))
    setCutProgress(0)
  }, [subject.steps.length]);

  const pointFromEvent = (e) => {
    const svg = svgRef.current
    if (!svg) return null
    const rect = svg.getBoundingClientRect()
    const vb = subject.viewBox.split(' ').map(Number)
    const scaleX = vb[2] / rect.width
    const scaleY = vb[3] / rect.height
    const cx = e.clientX ?? e.touches?.[0]?.clientX
    const cy = e.clientY ?? e.touches?.[0]?.clientY
    if (cx == null || cy == null) return null
    // RTL: موقعیت افقی نسبت به کادر
    return {
      x: (cx - rect.left) * scaleX,
      y: (cy - rect.top) * scaleY,
    }
  }

  const handleCutMove = (e) => {
    if (!dragging || !step || step.type !== 'cut') return
    const p = pointFromEvent(e)
    if (!p) return
    const near = step.paths.some((d) => {
      const m = d.match(/M\s*([\d.]+)\s+([\d.]+)\s+L\s*([\d.]+)\s+([\d.]+)/)
      if (!m) return false
      return distanceToSegment(p.x, p.y, +m[1], +m[2], +m[3], +m[4]) < 38
    })
    if (!near) return
    setCutProgress((prev) => {
      const next = Math.min(1, prev + 0.14)
      if (next >= 1 && prev < 1) setTimeout(completeStep, 300)
      return next
    })
  }

  const restart = () => {
    setStepIndex(0)
    setCutProgress(0)
    setDiscovered([])
    setSelected(null)
  }

  const toggleOrgan = (organ) => {
    setSelected(organ)
    setDiscovered((d) => (d.includes(organ.id) ? d : [...d, organ.id]))
  }

  const putBack = () => setSelected(null)

  return (
    <div>
      {/* نوار وضعیت */}
      <div className="mb-2 flex flex-wrap items-center gap-2 rounded-xl border border-[#e4dcd0] bg-white px-3 py-2 dark:border-slate-700 dark:bg-[#151d24]">
        <div className="text-[11px] text-slate-500 dark:text-slate-400">
          {ui.found}: <b className="text-lab-700 dark:text-lab-300">{discovered.length}</b> / {organs.length}
        </div>
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#eee8dc] dark:bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-l from-lab-500 to-clay-500 transition-all"
            style={{ width: `${(discovered.length / organs.length) * 100}%` }}
          />
        </div>
        <button
          onClick={restart}
          className="rounded-lg border border-[#e4dcd0] px-2.5 py-1 text-[11px] dark:border-slate-700"
        >
          {ui.restart}
        </button>
      </div>

      {subject.genderToggle && (
        <div className="mb-2 flex gap-1.5">
          {[
            ['male', ui.male],
            ['female', ui.female],
          ].map(([g, l]) => (
            <button
              key={g}
              onClick={() => {
                setGender(g)
                setSelected(null)
                setDiscovered([])
              }}
              className={`flex-1 rounded-lg py-1.5 text-[11px] font-bold transition ${
                gender === g ? 'bg-clay-500 text-white' : 'bg-[#f1ede2] text-slate-600 dark:bg-white/5 dark:text-slate-300'
              }`}
            >
              {ui.selectMode}: {l}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-3 lg:grid-cols-[1.35fr_1fr]">
        {/* بوم */}
        <div className="rounded-2xl border border-[#e4dcd0] bg-white p-2 dark:border-slate-700 dark:bg-[#151d24]">
          <svg
            ref={svgRef}
            viewBox={subject.viewBox}
            className="h-auto w-full touch-none select-none"
            onPointerDown={(e) => {
              if (step?.type === 'cut') {
                setDragging(true)
                e.currentTarget.setPointerCapture?.(e.pointerId)
              }
            }}
            onPointerMove={handleCutMove}
            onPointerUp={() => setDragging(false)}
            onPointerLeave={() => setDragging(false)}
          >
            <BodyFor subject={subjectId} gender={gender} opened={opened} />

            {/* خطوط راهنمای برش */}
            {step?.type === 'cut' &&
              step.paths.map((d, i) => (
                <CutLine key={i} d={d} done={cutProgress >= 1} progress={cutProgress} />
              ))}

            {/* اندام‌ها پس از باز شدن */}
            <AnimatePresence>
              {opened &&
                organs.map((o, i) => {
                  const isSel = selected?.id === o.id
                  const isFound = discovered.includes(o.id)
                  return (
                    <motion.g
                      key={o.id}
                      initial={reduce ? false : { scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ delay: reduce ? 0 : i * 0.02, duration: 0.3 }}
                      style={{ transformOrigin: `${o.x}px ${o.y}px`, cursor: 'pointer' }}
                      onClick={() => toggleOrgan(o)}
                    >
                      <circle cx={o.x} cy={o.y} r={o.r + 7} fill="transparent" />
                      <motion.circle
                        cx={o.x}
                        cy={o.y}
                        r={isSel ? o.r + 2 : o.r}
                        fill={isSel ? '#c56f42' : isFound ? 'rgba(43,153,131,0.6)' : 'rgba(43,153,131,0.28)'}
                        stroke={isSel ? '#8d4a26' : '#1f7b6b'}
                        strokeWidth="1.8"
                        animate={reduce || isFound ? {} : { opacity: [0.55, 1, 0.55] }}
                        transition={reduce ? {} : { duration: 2.4, repeat: Infinity }}
                      />
                      <text
                        x={o.x}
                        y={o.y + 3.2}
                        textAnchor="middle"
                        fontSize="8"
                        fontWeight="700"
                        fill={isSel ? '#fff' : '#0f2a26'}
                      >
                        {i + 1}
                      </text>
                    </motion.g>
                  )
                })}
            </AnimatePresence>
          </svg>

          {/* راهنمای مرحله */}
          {!opened && step && (
            <div className="mt-1 rounded-xl bg-[#f7f4ec] p-2.5 dark:bg-white/5">
              <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                <span className="rounded-full bg-clay-500 px-2 py-0.5 text-[10px] font-bold text-white">
                  {ui.step} {stepIndex + 1} / {subject.steps.length}
                </span>
                <span className="font-bold text-lab-800 dark:text-lab-200">{step.title}</span>
              </div>
              <p className="mt-1 text-[11px] leading-6 text-slate-600 dark:text-slate-300">{step.hint}</p>
              {step.type === 'click' ? (
                <button
                  onClick={completeStep}
                  className="mt-1.5 rounded-lg bg-lab-700 px-3 py-1.5 text-[11px] font-bold text-white"
                >
                  {step.action}
                </button>
              ) : (
                <div className="mt-1.5 flex items-center gap-2">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#e6dfd0] dark:bg-white/10">
                    <div className="h-full rounded-full bg-clay-500" style={{ width: `${cutProgress * 100}%` }} />
                  </div>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">{ui.dragHint}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* پنل اطلاعات — در موبایل به شکل bottom sheet */}
        <div>
          <AnimatePresence mode="wait">
            {selected ? (
              <motion.div
                key={selected.id}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                className="rounded-2xl border border-clay-400 bg-[#fdf6ee] p-3 dark:border-clay-600 dark:bg-clay-600/10"
              >
                <div className="mb-0.5 text-[10px] text-clay-600 dark:text-clay-400">{selected.group}</div>
                <div className="text-[14px] font-bold text-ink dark:text-slate-100">{selected.label}</div>
                <p className="mt-1 max-h-64 overflow-y-auto text-justify text-[12px] leading-7 text-slate-700 dark:text-slate-300">
                  {selected.text}
                </p>
                <button
                  onClick={putBack}
                  className="mt-2 rounded-lg border border-clay-400 px-2.5 py-1 text-[11px] text-clay-600 dark:border-clay-600 dark:text-clay-400"
                >
                  {ui.putBack}
                </button>
              </motion.div>
            ) : (
              <div className="rounded-2xl border border-dashed border-[#d8cfc0] p-4 text-center text-[11px] leading-6 text-slate-500 dark:border-slate-700 dark:text-slate-400">
                {opened ? 'روی هر اندام شماره‌دار بزنید تا متن همان اندام از جزوه نمایش داده شود.' : 'ابتدا مراحل تشریح را کامل کنید.'}
              </div>
            )}
          </AnimatePresence>

          {opened && (
            <>
              <div className="mt-2 max-h-44 overflow-y-auto rounded-2xl border border-[#e4dcd0] bg-white p-2 dark:border-slate-700 dark:bg-[#151d24]">
                <div className="mb-1 text-[11px] font-bold text-slate-500 dark:text-slate-400">فهرست اندام‌ها</div>
                <div className="grid grid-cols-2 gap-1">
                  {organs.map((o) => (
                    <button
                      key={o.id}
                      onClick={() => toggleOrgan(o)}
                      className={`truncate rounded-md px-2 py-1 text-[10px] text-right transition ${
                        discovered.includes(o.id)
                          ? 'bg-lab-100 text-lab-800 dark:bg-lab-700/40 dark:text-lab-200'
                          : 'bg-[#f7f4ec] text-slate-600 dark:bg-white/5 dark:text-slate-300'
                      }`}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>
              {discovered.length >= Math.min(6, organs.length) && (
                <Quiz subjectId={subjectId} organs={organs} />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
