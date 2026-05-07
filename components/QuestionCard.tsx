'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Question } from '@/lib/types'

interface QuestionCardProps {
  question: Question
  selectedAnswer: string | null
  eliminatedOptions: string[]
  isAnswering: boolean
  funFact: string | null
  onAnswer: (answer: string) => void
}

const OPTIONS: Array<{ key: 'option_a' | 'option_b' | 'option_c' | 'option_d'; label: string }> = [
  { key: 'option_a', label: 'A' },
  { key: 'option_b', label: 'B' },
  { key: 'option_c', label: 'C' },
  { key: 'option_d', label: 'D' },
]

export default function QuestionCard({
  question,
  selectedAnswer,
  eliminatedOptions,
  isAnswering,
  funFact,
  onAnswer,
}: QuestionCardProps) {
  function getButtonState(optionText: string): 'default' | 'correct' | 'wrong' | 'eliminated' | 'reveal' {
    if (eliminatedOptions.includes(optionText)) return 'eliminated'
    if (!selectedAnswer && !isAnswering) return 'default'
    if (optionText === question.correct_answer) return 'correct'
    if (optionText === selectedAnswer && optionText !== question.correct_answer) return 'wrong'
    if (isAnswering) return 'reveal'
    return 'default'
  }

  const stateStyles: Record<string, string> = {
    default:
      'border-space-border text-slate-200 hover:border-cyan-600 hover:bg-cyan-950/30 hover:text-cyan-100',
    correct:
      'border-green-500 bg-green-950/60 text-green-300',
    wrong:
      'border-red-500 bg-red-950/60 text-red-400',
    eliminated:
      'border-slate-800 bg-slate-900/20 text-slate-700 cursor-not-allowed opacity-40',
    reveal:
      'border-slate-700 text-slate-500',
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Question text */}
      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="glass-card rounded-2xl px-5 py-4 min-h-[80px] flex items-center"
        >
          <p className="font-rajdhani font-semibold text-lg leading-snug text-slate-100">
            {question.question}
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Answer options */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {OPTIONS.map(({ key, label }) => {
          const optionText = question[key]
          const state = getButtonState(optionText)
          const isEliminated = state === 'eliminated'

          return (
            <motion.button
              key={`${question.id}-${key}`}
              onClick={() => !isAnswering && !isEliminated && onAnswer(optionText)}
              disabled={isAnswering || isEliminated}
              className={`answer-btn glass-card rounded-xl px-4 py-3 text-left border transition-all duration-200 ${stateStyles[state]}`}
              whileHover={!isAnswering && !isEliminated ? { scale: 1.015 } : {}}
              whileTap={!isAnswering && !isEliminated ? { scale: 0.985 } : {}}
              animate={
                state === 'correct'
                  ? { boxShadow: ['0 0 0px #00FF7F00', '0 0 20px #00FF7F88', '0 0 8px #00FF7F44'] }
                  : state === 'wrong'
                  ? { boxShadow: ['0 0 0px #FF004000', '0 0 20px #FF004088', '0 0 8px #FF004044'] }
                  : {}
              }
              transition={{ duration: 0.4 }}
            >
              <div className="flex items-start gap-3">
                <span
                  className={`font-orbitron font-black text-sm shrink-0 mt-0.5 w-5 ${
                    state === 'correct'
                      ? 'text-green-400'
                      : state === 'wrong'
                      ? 'text-red-400'
                      : state === 'eliminated'
                      ? 'text-slate-700'
                      : 'text-cyan-600'
                  }`}
                >
                  {label}
                </span>
                <span className="font-rajdhani text-sm leading-snug">{optionText}</span>
                {state === 'correct' && (
                  <span className="ml-auto shrink-0 text-green-400 text-base">✓</span>
                )}
                {state === 'wrong' && (
                  <span className="ml-auto shrink-0 text-red-400 text-base">✗</span>
                )}
              </div>
            </motion.button>
          )
        })}
      </div>

      {/* Fun fact */}
      <AnimatePresence>
        {funFact && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="glass-card rounded-xl px-4 py-3 border border-yellow-600/30 bg-yellow-950/20"
          >
            <p className="text-xs font-rajdhani font-semibold text-yellow-400 mb-1 tracking-widest uppercase">
              💡 Fun Fact
            </p>
            <p className="font-rajdhani text-sm text-yellow-200 leading-relaxed">{funFact}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
