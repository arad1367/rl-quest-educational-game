export interface Question {
  id: number
  question: string
  option_a: string
  option_b: string
  option_c: string
  option_d: string
  correct_answer: string
  fun_fact: string
}

export interface LeaderboardEntry {
  id: string
  player_name: string
  score: number
  created_at: string
}

export type GamePhase = 'start' | 'playing' | 'gameover' | 'won'

export interface FloatingScoreItem {
  id: string
  amount: number
  isCombo: boolean
}
