'use client'

import { motion } from 'framer-motion'
import RobotSprite from './RobotSprite'

interface StartScreenProps {
  onStart: () => void
  isLoading: boolean
}

const FEATURE_ITEMS = [
  { icon: '❤️', label: '3 Lives System' },
  { icon: '⏱️', label: 'Dynamic Timer' },
  { icon: '🔥', label: 'Combo Streaks' },
  { icon: '✂️', label: '50/50 Power-Up' },
  { icon: '🛡️', label: 'Shield Power-Up' },
  { icon: '🏆', label: 'Global Leaderboard' },
]

export default function StartScreen({ onStart, isLoading }: StartScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8 relative">
      {/* Background grid */}
      <div
        className="fixed inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#00FFFF 1px, transparent 1px), linear-gradient(90deg, #00FFFF 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Main card */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="glass-card rounded-3xl max-w-lg w-full px-8 py-10 flex flex-col items-center gap-6 relative overflow-hidden"
      >
        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-cyan-500/40 rounded-tl-3xl" />
        <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-cyan-500/40 rounded-br-3xl" />

        {/* Robot */}
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          className="relative"
        >
          <div
            className="absolute -inset-4 rounded-full opacity-20 bg-cyan-400"
            style={{ filter: 'blur(16px)' }}
          />
          <RobotSprite size={80} />
        </motion.div>

        {/* Title */}
        <div className="text-center">
          <motion.h1
            className="font-orbitron font-black text-3xl text-cyan-400 leading-tight"
            style={{ textShadow: '0 0 20px #00FFFF, 0 0 40px #00FFFF44' }}
            animate={{ textShadow: ['0 0 20px #00FFFF', '0 0 40px #00FFFF, 0 0 80px #00FFFF44', '0 0 20px #00FFFF'] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            RL QUEST
          </motion.h1>
          <p className="font-rajdhani text-slate-400 text-sm mt-1 tracking-widest uppercase">
            Reinforcement Learning Challenge
          </p>
        </div>

        {/* Description */}
        <p className="font-rajdhani text-slate-300 text-center text-base leading-relaxed">
          Master <span className="text-cyan-400 font-semibold">35 questions</span> from the realm of Reinforcement
          Learning. Survive 3 hearts, collect combos, and claim your place on the global leaderboard!
        </p>

        {/* Feature grid */}
        <div className="grid grid-cols-3 gap-2 w-full">
          {FEATURE_ITEMS.map((f) => (
            <div
              key={f.label}
              className="flex flex-col items-center gap-1 p-2 rounded-lg bg-slate-900/40 border border-slate-800"
            >
              <span className="text-xl">{f.icon}</span>
              <span className="font-rajdhani text-xs text-slate-400 text-center leading-tight">{f.label}</span>
            </div>
          ))}
        </div>

        {/* Difficulty note */}
        <div className="w-full flex items-center gap-2 text-xs text-slate-500 font-rajdhani">
          <div className="flex-1 h-px bg-slate-800" />
          <span>Timer: 15s → 10s → 7s as you advance</span>
          <div className="flex-1 h-px bg-slate-800" />
        </div>

        {/* Start button */}
        <motion.button
          onClick={onStart}
          disabled={isLoading}
          className="relative w-full py-4 rounded-xl font-orbitron font-black text-lg text-space-dark overflow-hidden disabled:opacity-60 disabled:cursor-not-allowed"
          style={{
            background: 'linear-gradient(135deg, #00FFFF 0%, #0080FF 50%, #00FF7F 100%)',
            boxShadow: '0 0 20px #00FFFF44, 0 0 40px #0080FF22',
          }}
          whileHover={!isLoading ? { scale: 1.03, boxShadow: '0 0 30px #00FFFF66, 0 0 60px #0080FF44' } : {}}
          whileTap={!isLoading ? { scale: 0.97 } : {}}
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="inline-block w-4 h-4 border-2 border-slate-700 border-t-slate-900 rounded-full"
              />
              LOADING MISSION…
            </span>
          ) : (
            '▶ START MISSION'
          )}
        </motion.button>
      </motion.div>

      {/* Footer */}
      <p className="mt-6 font-rajdhani text-xs text-slate-700 text-center">
        128 questions in pool · 35 selected per run · Randomized every game
      </p>
    </div>
  )
}
