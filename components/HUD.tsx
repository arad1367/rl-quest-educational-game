'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { getTimerColor, getComboLabel, formatScore } from '@/lib/game-utils'

interface HUDProps {
  lives: number
  score: number
  combo: number
  timeLeft: number
  totalTime: number
  currentStep: number
  totalSteps: number
}

export default function HUD({ lives, score, combo, timeLeft, totalTime, currentStep, totalSteps }: HUDProps) {
  const timerColor = getTimerColor(timeLeft, totalTime)
  const timerRatio = timeLeft / totalTime
  const isUrgent = timerRatio < 0.3
  const comboLabel = getComboLabel(combo)

  return (
    <div className="flex items-center justify-between px-4 py-2 glass-card rounded-2xl">
      {/* Lives */}
      <div className="flex items-center gap-1.5">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className={`text-2xl select-none transition-all duration-300 ${i >= lives ? 'grayscale opacity-20' : ''}`}
            animate={i === lives && lives > 0 ? {} : {}}
          >
            ❤️
          </motion.span>
        ))}
      </div>

      {/* Center: Step + Timer */}
      <div className="flex flex-col items-center gap-0.5">
        <div className="font-rajdhani font-semibold text-slate-400 text-xs tracking-widest uppercase">
          Step {currentStep + 1} / {totalSteps}
        </div>

        {/* Circular timer */}
        <div className="relative w-14 h-14">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 44 44">
            <circle cx="22" cy="22" r="19" fill="none" stroke="#1A2744" strokeWidth="4" />
            <motion.circle
              cx="22"
              cy="22"
              r="19"
              fill="none"
              stroke={timerColor}
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 19}`}
              animate={{
                strokeDashoffset: (1 - timerRatio) * 2 * Math.PI * 19,
                stroke: timerColor,
              }}
              transition={{ duration: 0.3 }}
              style={{ filter: `drop-shadow(0 0 4px ${timerColor})` }}
            />
          </svg>
          <motion.div
            className="absolute inset-0 flex items-center justify-center font-orbitron font-black text-sm"
            style={{ color: timerColor, textShadow: `0 0 8px ${timerColor}` }}
            animate={isUrgent ? { scale: [1, 1.15, 1] } : { scale: 1 }}
            transition={isUrgent ? { repeat: Infinity, duration: 0.4 } : {}}
          >
            {timeLeft}
          </motion.div>
        </div>
      </div>

      {/* Right: Score + Combo */}
      <div className="flex flex-col items-end gap-0.5">
        <div className="font-orbitron font-black text-xl neon-text-cyan text-cyan-400">
          {formatScore(score)}
        </div>

        <AnimatePresence mode="wait">
          {comboLabel && (
            <motion.div
              key={comboLabel}
              initial={{ scale: 0.5, opacity: 0, y: 4 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.25, type: 'spring', stiffness: 300 }}
              className="font-rajdhani font-bold text-xs text-yellow-400"
              style={{ textShadow: '0 0 8px #FFD700' }}
            >
              {comboLabel}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
