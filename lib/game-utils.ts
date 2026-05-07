export function getTimeForStep(step: number): number {
  if (step < 10) return 15
  if (step < 25) return 10
  return 7
}

export function calcScore(timeLeft: number, combo: number): number {
  const base = 100
  const timeBonus = timeLeft * 10
  const comboMultiplier = 1 + Math.min(combo, 8) * 0.5
  return Math.round((base + timeBonus) * comboMultiplier)
}

export function getComboLabel(combo: number): string {
  if (combo >= 10) return '🔥 LEGENDARY x' + combo
  if (combo >= 7) return '⚡ GODLIKE x' + combo
  if (combo >= 5) return '💥 UNSTOPPABLE x' + combo
  if (combo >= 3) return '🌟 COMBO x' + combo
  if (combo >= 2) return '✨ STREAK x' + combo
  return ''
}

export function getTimerColor(timeLeft: number, totalTime: number): string {
  const ratio = timeLeft / totalTime
  if (ratio > 0.6) return '#00FF7F'
  if (ratio > 0.3) return '#FFD700'
  return '#FF0040'
}

export function formatScore(score: number): string {
  return score.toLocaleString()
}
