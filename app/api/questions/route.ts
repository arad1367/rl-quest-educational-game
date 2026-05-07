import { NextResponse } from 'next/server'
import { parseQuestionsCSV, selectRandomQuestions } from '@/lib/csv-parser'

export async function GET() {
  try {
    const all = parseQuestionsCSV()
    const selected = selectRandomQuestions(all, 35)
    return NextResponse.json({ questions: selected })
  } catch (err) {
    console.error('Failed to load questions:', err)
    return NextResponse.json({ error: 'Failed to load questions' }, { status: 500 })
  }
}
