import { motion, useReducedMotion } from 'framer-motion'

/** بوم بدن جانوران برای شبیه‌ساز تشریح — بدون تصویر خارجی، فقط SVG */

export function MouseBody({ gender, opened, reduce }) {
  return (
    <g>
      {/* دم */}
      <path d="M198 286 q60 24 96 48" fill="none" stroke="#c8b9a6" strokeWidth="7" strokeLinecap="round" />
      {/* بدن */}
      <ellipse cx="200" cy="196" rx="86" ry="96" fill="#f1ece1" stroke="#bfae97" strokeWidth="2" />
      {/* سر */}
      <circle cx="200" cy="80" r="46" fill="#f6f1e7" stroke="#bfae97" strokeWidth="2" />
      {/* گوش‌ها */}
      <circle cx="166" cy="46" r="14" fill="#eadfd0" stroke="#bfae97" strokeWidth="2" />
      <circle cx="234" cy="46" r="14" fill="#eadfd0" stroke="#bfae97" strokeWidth="2" />
      {/* چشم‌ها */}
      <circle cx="184" cy="74" r="4.5" fill="#b0453a" />
      <circle cx="216" cy="74" r="4.5" fill="#b0453a" />
      {/* بینی */}
      <circle cx="200" cy="98" r="4" fill="#bfae97" />
      {/* اندام‌های حرکتی، سنجاق‌شده */}
      {[
        [112, 138],
        [288, 138],
        [116, 246],
        [284, 246],
      ].map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx="17" ry="13" fill="#eae0d1" stroke="#bfae97" strokeWidth="1.6" />
          <circle cx={x} cy={y} r="3.6" fill="#7d7f80" />
        </g>
      ))}

      {/* خط برش راهنما پس از باز شدن */}
      {opened && (
        <motion.path
          d="M200 88 L200 276"
          stroke="#c56f42"
          strokeWidth="2"
          strokeDasharray="6 5"
          fill="none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.55 }}
        />
      )}

      {/* حفره شکمی باز */}
      {opened && (
        <motion.ellipse
          cx="200"
          cy="188"
          rx="72"
          ry="84"
          fill="#e8cdc4"
          stroke="#b98a7a"
          strokeWidth="1.6"
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: reduce ? 0 : 0.6 }}
        />
      )}
      {opened && (
        <motion.ellipse
          cx="200"
          cy="164"
          rx="52"
          ry="42"
          fill="#d9b8ae"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: reduce ? 0 : 0.25, duration: reduce ? 0 : 0.5 }}
        />
      )}

      {gender === 'male' ? (
        <ellipse cx="224" cy="300" rx="16" ry="12" fill="#e6d8c8" stroke="#bfae97" strokeWidth="1.6" />
      ) : (
        <path d="M186 280 q14 8 28 0" fill="none" stroke="#bfae97" strokeWidth="2" />
      )}
    </g>
  )
}

export function FrogBody({ opened, reduce }) {
  return (
    <g>
      {/* پاهای عقب */}
      <path d="M144 250 q-46 26 -84 40" fill="none" stroke="#9db98a" strokeWidth="15" strokeLinecap="round" />
      <path d="M256 250 q46 26 84 40" fill="none" stroke="#9db98a" strokeWidth="15" strokeLinecap="round" />
      <path d="M60 292 l-14 10 M74 296 l-8 14 M88 300 l-2 16" stroke="#9db98a" strokeWidth="5" strokeLinecap="round" />
      <path d="M340 292 l14 10 M326 296 l8 14 M312 300 l2 16" stroke="#9db98a" strokeWidth="5" strokeLinecap="round" />
      {/* دست‌ها */}
      <path d="M140 170 q-52 4 -74 34" fill="none" stroke="#9db98a" strokeWidth="11" strokeLinecap="round" />
      <path d="M260 170 q52 4 74 34" fill="none" stroke="#9db98a" strokeWidth="11" strokeLinecap="round" />
      {/* بدن */}
      <ellipse cx="200" cy="168" rx="84" ry="86" fill="#cfe0bd" stroke="#7f9c6c" strokeWidth="2" />
      {/* سر */}
      <ellipse cx="200" cy="74" rx="62" ry="42" fill="#d8e7c8" stroke="#7f9c6c" strokeWidth="2" />
      {/* چشم‌های برجسته */}
      <circle cx="172" cy="48" r="14" fill="#f2e9c9" stroke="#7f9c6c" strokeWidth="2" />
      <circle cx="228" cy="48" r="14" fill="#f2e9c9" stroke="#7f9c6c" strokeWidth="2" />
      <circle cx="172" cy="48" r="6" fill="#2b2b2b" />
      <circle cx="228" cy="48" r="6" fill="#2b2b2b" />
      {/* دهان */}
      <path d="M168 88 q32 18 64 0" fill="none" stroke="#7f9c6c" strokeWidth="2.4" strokeLinecap="round" />

      {opened && (
        <motion.ellipse
          cx="200"
          cy="170"
          rx="70"
          ry="70"
          fill="#ecd5cb"
          stroke="#bf9080"
          strokeWidth="1.8"
          initial={{ scale: 0.75, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: reduce ? 0 : 0.6 }}
        />
      )}
      {opened && (
        <motion.ellipse
          cx="200"
          cy="152"
          rx="48"
          ry="38"
          fill="#dcc0b4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: reduce ? 0 : 0.25, duration: reduce ? 0 : 0.5 }}
        />
      )}
      {opened && (
        <motion.circle
          cx="200"
          cy="126"
          r="9"
          fill="#c0504d"
          stroke="#8e3b39"
          initial={{ scale: 0 }}
          animate={{ scale: [1, 1.14, 1] }}
          transition={{ duration: reduce ? 0 : 1.1, repeat: reduce ? 0 : Infinity }}
        />
      )}
    </g>
  )
}

export function FishBody({ opened, reduce }) {
  return (
    <g>
      {/* دم */}
      <path d="M300 118 l56 -34 v70 z" fill="#b9cfd8" stroke="#6f8f9d" strokeWidth="2" />
      {/* بدن */}
      <ellipse cx="190" cy="118" rx="118" ry="52" fill="#dbe9ee" stroke="#6f8f9d" strokeWidth="2" />
      {/* سر */}
      <path d="M74 118 q10 -46 58 -52 l-2 104 q-46 -6 -56 -52 z" fill="#e6f1f5" stroke="#6f8f9d" strokeWidth="2" />
      {/* آبشش */}
      <path d="M92 92 q12 26 0 52" fill="none" stroke="#8aa9bd" strokeWidth="3" />
      <path d="M104 88 q14 30 0 60" fill="none" stroke="#8aa9bd" strokeWidth="2" />
      {/* چشم و دهان */}
      <circle cx="84" cy="108" r="6" fill="#22303a" />
      <path d="M58 124 q10 6 18 4" fill="none" stroke="#6f8f9d" strokeWidth="2.4" strokeLinecap="round" />
      {/* باله‌ها */}
      <path d="M170 66 l34 -22 6 24 z" fill="#b9cfd8" stroke="#6f8f9d" strokeWidth="1.6" />
      <path d="M186 170 l28 20 6 -20 z" fill="#b9cfd8" stroke="#6f8f9d" strokeWidth="1.6" />
      <path d="M132 146 q22 16 44 4" fill="#b9cfd8" stroke="#6f8f9d" strokeWidth="1.6" />
      {/* فلس‌ها */}
      {[0, 1, 2].map((row) =>
        [0, 1, 2, 3, 4, 5].map((col) => (
          <path
            key={`${row}-${col}`}
            d={`M${150 + col * 22} ${92 + row * 22} q8 8 0 16`}
            fill="none"
            stroke="#a7c4cf"
            strokeWidth="1"
            opacity="0.75"
          />
        ))
      )}

      {opened && (
        <motion.ellipse
          cx="188"
          cy="126"
          rx="86"
          ry="34"
          fill="#efd9d2"
          stroke="#b98a7a"
          strokeWidth="1.6"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: reduce ? 0 : 0.6 }}
        />
      )}
      {opened && (
        <motion.path
          d="M130 92 q60 -18 120 0 q-16 20 -60 20 q-44 0 -60 -20 z"
          fill="#cfe3ea"
          stroke="#8aa9bd"
          strokeWidth="1.4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: reduce ? 0 : 0.3, duration: reduce ? 0 : 0.5 }}
        />
      )}
    </g>
  )
}

export function BodyFor({ subject, gender, opened }) {
  const reduce = useReducedMotion()
  if (subject === 'mouse') return <MouseBody gender={gender} opened={opened} reduce={reduce} />
  if (subject === 'frog') return <FrogBody opened={opened} reduce={reduce} />
  return <FishBody opened={opened} reduce={reduce} />
}
