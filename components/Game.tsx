'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Question, GamePhase, FloatingScoreItem } from '@/lib/types'
import { getTimeForStep, calcScore } from '@/lib/game-utils'
import {
  playCorrect,
  playWrong,
  playCombo,
  playWin,
  playGameOver,
  playPowerUp,
  playShield,
} from '@/lib/sounds'

import StartScreen from './StartScreen'
import HUD from './HUD'
import GameMap from './GameMap'
import QuestionCard from './QuestionCard'
import PowerUps from './PowerUps'
import Leaderboard from './Leaderboard'
import EndScreen from './EndScreen'
import FloatingScore from './FloatingScore'
import Confetti from './Confetti'

// ─── Starfield (generated once, stable across renders) ──────────────────────
const STARS = Array.from({ length: 80 }, (_, i) => ({
  id: i,
  x: (i * 37.3) % 100,
  y: (i * 53.7) % 100,
  size: 0.8 + (i % 4) * 0.6,
  delay: (i * 0.19) % 4,
  dur: 2 + (i % 5),
}))

export default function Game() {
  // ─── Core game state ───────────────────────────────────────────────────────
  const [phase, setPhase] = useState<GamePhase>('start')
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentStep, setCurrentStep] = useState(0)
  const [lives, setLives] = useState(3)
  const [score, setScore] = useState(0)
  const [combo, setCombo] = useState(0)
  const [maxCombo, setMaxCombo] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)

  // ─── Per-question UI state ─────────────────────────────────────────────────
  const [timeLeft, setTimeLeft] = useState(15)
  const [totalTime, setTotalTime] = useState(15)
  const [isAnswering, setIsAnswering] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [funFact, setFunFact] = useState<string | null>(null)
  const [eliminatedOptions, setEliminatedOptions] = useState<string[]>([])

  // ─── Power-ups ─────────────────────────────────────────────────────────────
  const [fiftyFiftyAvailable, setFiftyFiftyAvailable] = useState(true)
  const [shieldAvailable, setShieldAvailable] = useState(true)
  const [shieldActive, setShieldActive] = useState(false)

  // ─── Visual effects ────────────────────────────────────────────────────────
  const [screenFlash, setScreenFlash] = useState<'red' | 'green' | null>(null)
  const [screenShake, setScreenShake] = useState(false)
  const [floatingScores, setFloatingScores] = useState<FloatingScoreItem[]>([])
  const [showConfetti, setShowConfetti] = useState(false)
  const [confettiIntensity, setConfettiIntensity] = useState<'small' | 'big'>('small')
  const [isLoadingQuestions, setIsLoadingQuestions] = useState(false)

  // ─── Stable ref snapshot (avoids stale closures) ──────────────────────────
  const snap = useRef({
    phase,
    questions,
    currentStep,
    lives,
    score,
    combo,
    maxCombo,
    correctCount,
    timeLeft,
    isAnswering,
    shieldActive,
    fiftyFiftyAvailable,
    shieldAvailable,
  })
  snap.current = {
    phase,
    questions,
    currentStep,
    lives,
    score,
    combo,
    maxCombo,
    correctCount,
    timeLeft,
    isAnswering,
    shieldActive,
    fiftyFiftyAvailable,
    shieldAvailable,
  }

  // ─── Floating score helper ─────────────────────────────────────────────────
  const addFloatingScore = useCallback((amount: number, isCombo: boolean) => {
    const id = `${Date.now()}-${Math.random()}`
    setFloatingScores((prev) => [...prev, { id, amount, isCombo }])
    setTimeout(() => setFloatingScores((prev) => prev.filter((x) => x.id !== id)), 2200)
  }, [])

  // ─── Screen effect helpers ─────────────────────────────────────────────────
  const triggerFlash = useCallback((color: 'red' | 'green') => {
    setScreenFlash(color)
    setTimeout(() => setScreenFlash(null), 600)
  }, [])

  const triggerShake = useCallback(() => {
    setScreenShake(true)
    setTimeout(() => setScreenShake(false), 700)
  }, [])

  const triggerConfettiEffect = useCallback((intensity: 'small' | 'big') => {
    setConfettiIntensity(intensity)
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), intensity === 'big' ? 4000 : 2000)
  }, [])

  // ─── Core answer processing ────────────────────────────────────────────────
  const processAnswer = useCallback(
    (answer: string | null) => {
      const s = snap.current
      if (s.isAnswering || s.phase !== 'playing') return

      setIsAnswering(true)
      setSelectedAnswer(answer)

      const q = s.questions[s.currentStep]
      const isCorrect = answer !== null && answer === q.correct_answer

      if (isCorrect) {
        triggerFlash('green')
        const newCombo = s.combo + 1
        const earned = calcScore(s.timeLeft, newCombo)
        const newMaxCombo = Math.max(s.maxCombo, newCombo)

        setCombo(newCombo)
        setMaxCombo(newMaxCombo)
        setScore((prev) => prev + earned)
        setCorrectCount((prev) => prev + 1)
        addFloatingScore(earned, newCombo > 2)

        playCorrect()
        if (newCombo >= 3) setTimeout(playCombo, 150)
        triggerConfettiEffect('small')
      } else {
        triggerFlash('red')
        triggerShake()
        setCombo(0)

        if (s.shieldActive) {
          setShieldActive(false)
        } else {
          setLives((prev) => prev - 1)
        }

        playWrong()
      }

      setFunFact(q.fun_fact)

      // Transition after showing feedback
      setTimeout(() => {
        const newLives = isCorrect ? s.lives : s.shieldActive ? s.lives : s.lives - 1
        const isLastStep = s.currentStep >= 34

        setIsAnswering(false)
        setSelectedAnswer(null)
        setFunFact(null)
        setEliminatedOptions([])

        if (!isCorrect && newLives <= 0) {
          setPhase('gameover')
          playGameOver()
        } else if (isLastStep) {
          setPhase('won')
          playWin()
          triggerConfettiEffect('big')
        } else {
          const nextStep = s.currentStep + 1
          const nextTime = getTimeForStep(nextStep)
          setCurrentStep(nextStep)
          setTimeLeft(nextTime)
          setTotalTime(nextTime)
          setPhase('playing')
        }
      }, 2400)
    },
    [addFloatingScore, triggerFlash, triggerShake, triggerConfettiEffect]
  )

  // ─── Countdown timer ───────────────────────────────────────────────────────
  useEffect(() => {
    if (phase !== 'playing' || isAnswering) return
    if (timeLeft <= 0) {
      processAnswer(null)
      return
    }
    const t = setTimeout(() => setTimeLeft((tl) => tl - 1), 1000)
    return () => clearTimeout(t)
  }, [phase, timeLeft, isAnswering, processAnswer])

  // ─── Power-up: 50/50 ──────────────────────────────────────────────────────
  const handleFiftyFifty = useCallback(() => {
    const s = snap.current
    if (!s.fiftyFiftyAvailable || s.isAnswering) return

    const q = s.questions[s.currentStep]
    const wrongOptions = [q.option_a, q.option_b, q.option_c, q.option_d].filter(
      (opt) => opt !== q.correct_answer
    )
    const toEliminate = wrongOptions.sort(() => Math.random() - 0.5).slice(0, 2)
    setEliminatedOptions(toEliminate)
    setFiftyFiftyAvailable(false)
    playPowerUp()
  }, [])

  // ─── Power-up: Shield ─────────────────────────────────────────────────────
  const handleShield = useCallback(() => {
    const s = snap.current
    if (!s.shieldAvailable || s.isAnswering || s.shieldActive) return
    setShieldActive(true)
    setShieldAvailable(false)
    playShield()
  }, [])

  // ─── Start game ────────────────────────────────────────────────────────────
  const handleStart = useCallback(async () => {
    setIsLoadingQuestions(true)
    try {
      const res = await fetch('/api/questions')
      const data = await res.json()
      if (!data.questions?.length) throw new Error('No questions')
      setQuestions(data.questions)

      // Reset all state
      setCurrentStep(0)
      setLives(3)
      setScore(0)
      setCombo(0)
      setMaxCombo(0)
      setCorrectCount(0)
      setFiftyFiftyAvailable(true)
      setShieldAvailable(true)
      setShieldActive(false)
      setEliminatedOptions([])
      setSelectedAnswer(null)
      setFunFact(null)
      setIsAnswering(false)
      setFloatingScores([])

      const startTime = getTimeForStep(0)
      setTimeLeft(startTime)
      setTotalTime(startTime)
      setPhase('playing')
    } catch (err) {
      console.error('Failed to start game:', err)
    } finally {
      setIsLoadingQuestions(false)
    }
  }, [])

  // ─── Play again ────────────────────────────────────────────────────────────
  const handlePlayAgain = useCallback(() => {
    setPhase('start')
  }, [])

  // ─── Render ────────────────────────────────────────────────────────────────
  const currentQuestion = questions[currentStep]

  return (
    <div
      className={`relative min-h-screen overflow-hidden ${screenShake ? 'animate-shake-screen' : ''}`}
      style={{ backgroundColor: '#080B14' }}
    >
      {/* Starfield */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {STARS.map((s) => (
          <motion.div
            key={s.id}
            className="absolute rounded-full bg-white"
            style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size * 2, height: s.size * 2 }}
            animate={{ opacity: [0.9, 0.15, 0.9] }}
            transition={{ duration: s.dur, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              'linear-gradient(#00FFFF 1px, transparent 1px), linear-gradient(90deg, #00FFFF 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      {/* Screen flash overlay */}
      <AnimatePresence>
        {screenFlash && (
          <motion.div
            key={screenFlash}
            className={`fixed inset-0 pointer-events-none z-50 ${
              screenFlash === 'red' ? 'flash-red' : 'flash-green'
            }`}
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
          />
        )}
      </AnimatePresence>

      {/* Confetti */}
      <Confetti active={showConfetti} intensity={confettiIntensity} />

      {/* Floating score popups */}
      <FloatingScore items={floatingScores} />

      {/* Leaderboard (always visible) */}
      <Leaderboard />

      {/* ── START SCREEN ─────────────────────────────────────────────────── */}
      <AnimatePresence>
        {phase === 'start' && (
          <motion.div
            key="start"
            className="relative z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.3 }}
          >
            <StartScreen onStart={handleStart} isLoading={isLoadingQuestions} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── PLAYING SCREEN ───────────────────────────────────────────────── */}
      <AnimatePresence>
        {phase === 'playing' && currentQuestion && (
          <motion.div
            key="playing"
            className="relative z-10 min-h-screen flex flex-col px-4 py-4 gap-4 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* HUD */}
            <HUD
              lives={lives}
              score={score}
              combo={combo}
              timeLeft={timeLeft}
              totalTime={totalTime}
              currentStep={currentStep}
              totalSteps={35}
            />

            {/* Map */}
            <GameMap
              currentStep={currentStep}
              totalSteps={35}
              isAnswering={isAnswering}
            />

            {/* Power-ups row */}
            <div className="flex items-center justify-between">
              <PowerUps
                fiftyFiftyAvailable={fiftyFiftyAvailable}
                shieldAvailable={shieldAvailable}
                shieldActive={shieldActive}
                isAnswering={isAnswering}
                onFiftyFifty={handleFiftyFifty}
                onShield={handleShield}
              />

              {/* Shield indicator */}
              <AnimatePresence>
                {shieldActive && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-purple-500/60 bg-purple-950/40"
                    style={{ boxShadow: '0 0 12px #BF40FF44' }}
                  >
                    <motion.span
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 1.2 }}
                      className="text-base"
                    >
                      🛡️
                    </motion.span>
                    <span className="font-rajdhani text-xs font-semibold text-purple-300">ACTIVE</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Question card + answers */}
            <div className="flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                >
                  <QuestionCard
                    question={currentQuestion}
                    selectedAnswer={selectedAnswer}
                    eliminatedOptions={eliminatedOptions}
                    isAnswering={isAnswering}
                    funFact={funFact}
                    onAnswer={processAnswer}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── END SCREENS ──────────────────────────────────────────────────── */}
      <AnimatePresence>
        {(phase === 'gameover' || phase === 'won') && (
          <EndScreen
            phase={phase}
            score={score}
            combo={maxCombo}
            correctAnswers={correctCount}
            onPlayAgain={handlePlayAgain}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
