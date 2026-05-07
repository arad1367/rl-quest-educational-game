'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { FloatingScoreItem } from '@/lib/types'

interface Props {
  items: FloatingScoreItem[]
}

export default function FloatingScore({ items }: Props) {
  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      <AnimatePresence>
        {items.map((item) => (
          <motion.div
            key={item.id}
            className="absolute left-1/2 top-1/3"
            initial={{ opacity: 1, y: 0, x: '-50%', scale: 0.8 }}
            animate={{ opacity: 0, y: -120, scale: 1.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.8, ease: 'easeOut' }}
          >
            <div
              className={`font-orbitron font-black text-center select-none ${
                item.isCombo
                  ? 'text-yellow-400 text-3xl'
                  : 'text-cyan-300 text-2xl'
              }`}
              style={{
                textShadow: item.isCombo
                  ? '0 0 12px #FFD700, 0 0 24px #FFD70088'
                  : '0 0 10px #00FFFF, 0 0 20px #00FFFF66',
              }}
            >
              {item.isCombo && (
                <div className="text-sm text-orange-400 mb-0.5" style={{ textShadow: '0 0 8px #FF8C00' }}>
                  COMBO!
                </div>
              )}
              +{item.amount.toLocaleString()}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
