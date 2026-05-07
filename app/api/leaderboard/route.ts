import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET() {
  const { data, error } = await supabase
    .from('leaderboard')
    .select('id, player_name, score, created_at')
    .order('score', { ascending: false })
    .limit(10)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ entries: data })
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { player_name, score } = body

  if (!player_name || typeof score !== 'number') {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 })
  }

  const sanitizedName = String(player_name).trim().slice(0, 20)
  if (!sanitizedName) {
    return NextResponse.json({ error: 'Name required' }, { status: 400 })
  }

  const { data, error } = await supabase
    .from('leaderboard')
    .insert({ player_name: sanitizedName, score })
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ entry: data }, { status: 201 })
}
