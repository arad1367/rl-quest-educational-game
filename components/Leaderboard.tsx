'use client'

import { useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LeaderboardEntry } from '@/lib/types'

const RANK_ICONS = ['🥇', '🥈', '🥉']
const RANK_COLORS = ['text-yellow-400', 'text-slate-300', 'text-orange-400']

export default function Leaderboard() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isOpen, setIsOpen] = useState(true)

  const fetchLeaderboard = useCallback(async () => {
    try {
      const res = await fetch('/api/leaderboard')
      if (res.ok) {
        const data = await res.json()
        setEntries((data.entries || []).slice(0, 3))
      }
    } catch {
      // Silently fail — Supabase might not be configured yet
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchLeaderboard()
    const interval = setInterval(fetchLeaderboard, 30_000)
    return () => clearInterval(interval)
  }, [fetchLeaderboard])

  return (
    <div className="fixed top-4 right-4 z-30 w-56">
      <button
        onClick={() => setIsOpen((o) => !o)}
        className="w-full glass-card rounded-t-xl px-3 py-2 flex items-center justify-between text-cyan-400 hover:text-cyan-300 transition-colors"
      >
        <span className="font-orbitron text-xs font-bold tracking-wider neon-text-cyan">
          🏆 TOP SCORES
        </span>
        <span className="text-xs opacity-60">{isOpen ? '▲' : '▼'}</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="glass-card rounded-b-xl px-3 py-3 space-y-2">
              {isLoading ? (
                <div className="text-center text-cyan-500 text-xs py-2 animate-pulse">
                  Loading…
                </div>
              ) : entries.length === 0 ? (
                <div className="text-center text-slate-500 text-xs py-2">
                  No scores yet!
                  <br />
                  Be the first!
                </div>
              ) : (
                entries.map((entry, i) => (
                  <motion.div
                    key={entry.id}
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.07 }}
                    className="flex items-center gap-2"
                  >
                    <span className="text-lg w-6 text-center">{RANK_ICONS[i]}</span>
                    <div className="flex-1 min-w-0">
                      <div className={`font-rajdhani font-bold text-sm truncate ${RANK_COLORS[i]}`}>
                        {entry.player_name}
                      </div>
                      <div className="font-orbitron text-xs text-cyan-400">
                        {entry.score.toLocaleString()}
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
