import { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import content from '../content.json'

const faDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']
const toFa = (n) => String(n).replace(/\d/g, (d) => faDigits[+d])

const EYEPIECES = [10]
const OBJECTIVES = [4, 10, 40, 100]

export default function MagnificationCalculator() {
  const [eyepiece, setEyepiece] = useState(10)
  const [objective, setObjective] = useState(40)
  const reduce = useReducedMotion()

  const total = useMemo(() => eyepiece * objective, [eyepiece, objective])

  return (
    <div className="rounded-2xl border border-[#e4dcd0] bg-white p-4 dark:border-slate-700 dark:bg-[#151d24]">
      <div className="mb-3 text-[13px] font-bold text-lab-800 dark:text-lab-200">
        بزرگ‌نمایی کل = بزرگ‌نمایی عدسی چشمی × بزرگ‌نمایی عدسی شیئی
      </div>

      <div className="space-y-3">
        <div>
          <div className="mb-1.5 flex items-center justify-between text-[12px] text-slate-600 dark:text-slate-300">
            <span>عدسی چشمی</span>
            <span className="font-bold text-clay-600 dark:text-clay-400">{toFa(eyepiece)}×</span>
          </div>
          <div className="flex gap-1.5">
            {EYEPIECES.map((v) => (
              <button
                key={v}
                onClick={() => setEyepiece(v)}
                className={`flex-1 rounded-lg py-1.5 text-[12px] transition ${
                  eyepiece === v ? 'bg-lab-700 text-white' : 'bg-[#f1ede2] text-slate-600 dark:bg-white/5 dark:text-slate-300'
                }`}
              >
                {toFa(v)}×
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between text-[12px] text-slate-600 dark:text-slate-300">
            <span>عدسی شیئی</span>
            <span className="font-bold text-clay-600 dark:text-clay-400">{toFa(objective)}×</span>
          </div>
          <div className="flex gap-1.5">
            {OBJECTIVES.map((v) => (
              <button
                key={v}
                onClick={() => setObjective(v)}
                className={`flex-1 rounded-lg py-1.5 text-[12px] transition ${
                  objective === v
                    ? 'bg-lab-700 text-white'
                    : 'bg-[#f1ede2] text-slate-600 dark:bg-white/5 dark:text-slate-300'
                }`}
              >
                {toFa(v)}×
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-gradient-to-l from-lab-700 to-lab-600 p-3 text-center text-white">
        <div className="text-[11px] opacity-85">بزرگ‌نمایی نهایی</div>
        <motion.div
          key={total}
          initial={reduce ? false : { scale: 0.9, opacity: 0.4 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 320, damping: 22 }}
          className="text-2xl font-bold"
        >
          {toFa(total)} برابر
        </motion.div>
        <div className="mt-1 text-[11px] opacity-85">
          {toFa(eyepiece)} × {toFa(objective)} = {toFa(total)}
        </div>
      </div>

      <div className="mt-2 text-center text-[11px] leading-6 text-slate-500 dark:text-slate-400">
        اگر ۱۰۰× با روغن عدسی (Immersion Oil) به کار رود، بیشترین بزرگ‌نمایی معمول میکروسکوپ نوری{' '}
        {toFa(1000)} برابر است.
      </div>
    </div>
  )
}
