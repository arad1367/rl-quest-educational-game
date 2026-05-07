'use client'

import { motion } from 'framer-motion'

interface PowerUpsProps {
  fiftyFiftyAvailable: boolean
  shieldAvailable: boolean
  shieldActive: boolean
  isAnswering: boolean
  onFiftyFifty: () => void
  onShield: () => void
}

export default function PowerUps({
  fiftyFiftyAvailable,
  shieldAvailable,
  shieldActive,
  isAnswering,
  onFiftyFifty,
  onShield,
}: PowerUpsProps) {
  return (
    <div className="flex items-center gap-3">
      <PowerButton
        label="50/50"
        icon="✂️"
        available={fiftyFiftyAvailable}
        active={false}
        disabled={isAnswering}
        color="cyan"
        onClick={onFiftyFifty}
        tooltip="Eliminates two wrong answers"
      />
      <PowerButton
        label="SHIELD"
        icon="🛡️"
        available={shieldAvailable}
        active={shieldActive}
        disabled={isAnswering}
        color="purple"
        onClick={onShield}
        tooltip="Blocks next heart loss"
      />
    </div>
  )
}

interface PowerButtonProps {
  label: string
  icon: string
  available: boolean
  active: boolean
  disabled: boolean
  color: 'cyan' | 'purple'
  onClick: () => void
  tooltip: string
}

function PowerButton({ label, icon, available, active, disabled, color, onClick, tooltip }: PowerButtonProps) {
  const colorMap = {
    cyan: {
      available: 'border-cyan-500 text-cyan-400 hover:bg-cyan-950 hover:border-cyan-400',
      active: 'border-cyan-400 bg-cyan-900/40 text-cyan-300',
      used: 'border-slate-700 text-slate-600 cursor-not-allowed',
      shadow: '#00FFFF',
    },
    purple: {
      available: 'border-purple-500 text-purple-400 hover:bg-purple-950 hover:border-purple-400',
      active: 'border-purple-400 bg-purple-900/40 text-purple-300',
      used: 'border-slate-700 text-slate-600 cursor-not-allowed',
      shadow: '#BF40FF',
    },
  }
  const c = colorMap[color]

  const isUsed = !available && !active
  const cls = active ? c.active : isUsed ? c.used : c.available

  return (
    <div className="relative group">
      <motion.button
        onClick={!isUsed && !disabled ? onClick : undefined}
        disabled={isUsed || disabled}
        className={`relative px-3 py-1.5 rounded-lg border text-xs font-orbitron font-bold transition-all select-none ${cls}`}
        whileHover={!isUsed && !disabled ? { scale: 1.06 } : {}}
        whileTap={!isUsed && !disabled ? { scale: 0.96 } : {}}
        style={active ? { boxShadow: `0 0 12px ${c.shadow}66, 0 0 24px ${c.shadow}33` } : {}}
        animate={active ? { boxShadow: [`0 0 8px ${c.shadow}44`, `0 0 20px ${c.shadow}99`, `0 0 8px ${c.shadow}44`] } : {}}
        transition={active ? { repeat: Infinity, duration: 1.5 } : {}}
      >
        <span className="mr-1">{icon}</span>
        {label}
        {isUsed && (
          <span className="ml-1 text-slate-700">✗</span>
        )}
        {active && (
          <span className="ml-1 text-green-400 text-xs">●</span>
        )}
      </motion.button>

      {/* Tooltip */}
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-slate-900 border border-slate-700 rounded text-xs text-slate-300 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
        {isUsed ? 'Already used' : tooltip}
      </div>
    </div>
  )
}
