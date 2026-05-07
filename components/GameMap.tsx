'use client'

import { motion } from 'framer-motion'
import RobotSprite from './RobotSprite'

interface GameMapProps {
  currentStep: number
  totalSteps: number
  isAnswering: boolean
}

const MILESTONES = [0, 5, 10, 15, 20, 25, 30, 34]

const STAR_DATA = [
  { x: 5, y: 20, size: 1.5, delay: 0 },
  { x: 15, y: 60, size: 1, delay: 0.5 },
  { x: 30, y: 15, size: 2, delay: 1 },
  { x: 45, y: 70, size: 1.5, delay: 1.5 },
  { x: 60, y: 25, size: 1, delay: 0.8 },
  { x: 75, y: 55, size: 2, delay: 0.3 },
  { x: 85, y: 30, size: 1.5, delay: 1.2 },
  { x: 92, y: 65, size: 1, delay: 0.7 },
  { x: 20, y: 40, size: 1, delay: 1.8 },
  { x: 55, y: 45, size: 1.5, delay: 0.4 },
  { x: 70, y: 10, size: 1, delay: 1.1 },
  { x: 38, y: 80, size: 2, delay: 0.9 },
]

export default function GameMap({ currentStep, totalSteps, isAnswering }: GameMapProps) {
  const progress = (currentStep / (totalSteps - 1)) * 100

  return (
    <div className="relative w-full h-28 overflow-hidden rounded-xl platform-track select-none">
      {/* Stars */}
      {STAR_DATA.map((s, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size * 2,
            height: s.size * 2,
          }}
          animate={{ opacity: [1, 0.2, 1] }}
          transition={{ duration: 2 + s.delay, repeat: Infinity, delay: s.delay }}
        />
      ))}

      {/* Nebula glow patches */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, #0080FF 0%, transparent 70%)',
            width: 200,
            height: 80,
            left: '10%',
            top: '10%',
          }}
        />
        <div
          className="absolute rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, #BF40FF 0%, transparent 70%)',
            width: 150,
            height: 60,
            right: '15%',
            top: '5%',
          }}
        />
      </div>

      {/* Platform rail */}
      <div className="absolute bottom-8 left-6 right-6 h-2 bg-slate-800 rounded-full overflow-hidden">
        <div
          className="progress-bar-fill h-full rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Milestone markers */}
      {MILESTONES.map((step) => {
        const pos = (step / (totalSteps - 1)) * 100
        const reached = currentStep >= step
        return (
          <div
            key={step}
            className="absolute bottom-6 flex flex-col items-center"
            style={{ left: `calc(6px + ${pos}% * (100% - 12px) / 100)` }}
          >
            <div
              className={`w-3 h-3 rounded-full border-2 transition-colors duration-500 ${
                reached
                  ? 'bg-cyan-400 border-cyan-300'
                  : 'bg-slate-700 border-slate-600'
              }`}
              style={reached ? { boxShadow: '0 0 8px #00FFFF' } : {}}
            />
            {step === 34 && (
              <span className="text-lg mt-0.5 leading-none select-none">🏁</span>
            )}
          </div>
        )
      })}

      {/* Robot avatar */}
      <motion.div
        className="absolute bottom-9"
        style={{ left: `calc(4px + ${progress}% * (100% - 80px) / 100)` }}
        animate={{ left: `calc(4px + ${progress}% * (100% - 80px) / 100)` }}
        transition={{ type: 'spring', stiffness: 80, damping: 18 }}
      >
        <motion.div
          animate={
            isAnswering
              ? { y: [0, -6, 0] }
              : { y: [0, -3, 0] }
          }
          transition={{
            repeat: Infinity,
            duration: isAnswering ? 0.4 : 1,
            ease: 'easeInOut',
          }}
        >
          <RobotSprite isWalking={!isAnswering} size={48} />
        </motion.div>
      </motion.div>

      {/* Step label */}
      <div className="absolute top-2 left-3 font-rajdhani text-xs font-semibold text-slate-500 tracking-wider">
        PROGRESS
      </div>
      <div className="absolute top-2 right-3 font-orbitron text-xs text-cyan-500">
        {currentStep + 1}/{totalSteps}
      </div>
    </div>
  )
}
