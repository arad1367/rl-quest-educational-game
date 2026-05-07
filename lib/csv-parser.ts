import fs from 'fs'
import path from 'path'
import { Question } from './types'

function parseCSVLine(line: string): string[] {
  const result: string[] = []
  let current = ''
  let inQuotes = false
  let i = 0

  while (i < line.length) {
    const char = line[i]

    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"'
        i += 2
        continue
      }
      inQuotes = !inQuotes
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim())
      current = ''
    } else {
      current += char
    }
    i++
  }

  result.push(current.trim())
  return result
}

export function parseQuestionsCSV(): Question[] {
  const csvPath = path.join(process.cwd(), 'questions_120.csv')
  const content = fs.readFileSync(csvPath, 'utf-8')
  const lines = content.trim().split('\n')

  const questions: Question[] = []

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim()
    if (!line) continue

    const values = parseCSVLine(line)
    if (values.length < 8) continue

    questions.push({
      id: parseInt(values[0]) || i,
      question: values[1],
      option_a: values[2],
      option_b: values[3],
      option_c: values[4],
      option_d: values[5],
      correct_answer: values[6],
      fun_fact: values[7],
    })
  }

  return questions
}

export function selectRandomQuestions(questions: Question[], count: number): Question[] {
  const shuffled = [...questions].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, Math.min(count, shuffled.length))
}
