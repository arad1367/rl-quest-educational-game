'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { formatScore } from '@/lib/game-utils'
import RobotSprite from './RobotSprite'

interface EndScreenProps {
  phase: 'gameover' | 'won'
  score: number
  combo: number
  correctAnswers: number
  onPlayAgain: () => void
}

export default function EndScreen({ phase, score, combo, correctAnswers, onPlayAgain }: EndScreenProps) {
  const [name, setName] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const isWin = phase === 'won'

  async function handleSubmit() {
    if (!name.trim()) {
      setError('Please enter your name')
      return
    }
    setIsSubmitting(true)
    setError('')

    try {
      const res = await fetch('/api/leaderboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ player_name: name.trim(), score }),
      })
      if (res.ok) {
        setSubmitted(true)
      } else {
        const data = await res.json()
        setError(data.error || 'Failed to submit score')
      }
    } catch {
      setError('Network error — check your connection')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center px-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="glass-card rounded-3xl max-w-md w-full px-8 py-10 flex flex-col items-center gap-6 relative"
      >
        {/* Corner accents */}
        <div
          className={`absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 rounded-tl-3xl ${isWin ? 'border-yellow-500/50' : 'border-red-500/30'}`}
        />
        <div
          className={`absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 rounded-br-3xl ${isWin ? 'border-yellow-500/50' : 'border-red-500/30'}`}
        />

        {/* Status icon */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-6xl select-none"
        >
          {isWin ? '🏆' : '💀'}
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center"
        >
          <h2
            className={`font-orbitron font-black text-2xl ${isWin ? 'text-yellow-400' : 'text-red-400'}`}
            style={{
              textShadow: isWin ? '0 0 20px #FFD700, 0 0 40px #FFD70066' : '0 0 20px #FF0040, 0 0 40px #FF004066',
            }}
          >
            {isWin ? 'MISSION COMPLETE!' : 'GAME OVER'}
          </h2>
          <p className="font-rajdhani text-slate-400 text-sm mt-1">
            {isWin
              ? 'You mastered all 35 RL concepts!'
              : 'Your agent has been terminated.'}
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="w-full grid grid-cols-3 gap-3"
        >
          <StatBox label="FINAL SCORE" value={formatScore(score)} color="cyan" />
          <StatBox label="CORRECT" value={`${correctAnswers}/35`} color="green" />
          <StatBox label="MAX COMBO" value={`x${combo}`} color="yellow" />
        </motion.div>

        {/* Leaderboard submission */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="w-full"
        >
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="submitted"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center gap-2 py-3"
              >
                <span className="text-3xl">✅</span>
                <p className="font-rajdhani font-semibold text-green-400 text-sm">
                  Score submitted to leaderboard!
                </p>
              </motion.div>
            ) : (
              <motion.div key="form" className="flex flex-col gap-3">
                <p className="font-rajdhani font-semibold text-slate-400 text-sm text-center">
                  Save your score to the leaderboard:
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value.slice(0, 20))}
                    onKeyDown={(e) => e.key === 'Enter' && !isSubmitting && handleSubmit()}
                    placeholder="Enter your name…"
                    maxLength={20}
                    className="flex-1 bg-slate-900/80 border border-slate-700 focus:border-cyan-500 rounded-lg px-3 py-2 text-sm font-rajdhani text-slate-200 placeholder-slate-600 outline-none transition-colors"
                  />
                  <motion.button
                    onClick={handleSubmit}
                    disabled={isSubmitting || !name.trim()}
                    className="px-4 py-2 rounded-lg font-orbitron font-bold text-xs text-space-dark bg-cyan-400 disabled:opacity-40 disabled:cursor-not-allowed"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    {isSubmitting ? '…' : 'SUBMIT'}
                  </motion.button>
                </div>
                {error && (
                  <p className="font-rajdhani text-red-400 text-xs text-center">{error}</p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Robot + Play Again */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="w-full flex flex-col items-center gap-4"
        >
          <div className="flex items-center gap-2 text-slate-500 text-xs font-rajdhani">
            <div className="flex-1 h-px bg-slate-800" />or<div className="flex-1 h-px bg-slate-800" />
          </div>

          <motion.button
            onClick={onPlayAgain}
            className="w-full py-3 rounded-xl font-orbitron font-black text-sm text-space-dark"
            style={{ background: 'linear-gradient(135deg, #00FFFF, #0080FF)' }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            🔄 PLAY AGAIN
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  )
}

function StatBox({ label, value, color }: { label: string; value: string; color: string }) {
  const colorMap: Record<string, string> = {
    cyan: 'text-cyan-400',
    green: 'text-green-400',
    yellow: 'text-yellow-400',
  }
  return (
    <div className="glass-card rounded-xl p-3 flex flex-col items-center gap-1 text-center">
      <div className={`font-orbitron font-black text-lg ${colorMap[color]}`}>{value}</div>
      <div className="font-rajdhani text-xs text-slate-500 tracking-widest">{label}</div>
    </div>
  )
}
