# 🤖 RL Quest — Reinforcement Learning Educational Game

> A competitive, interactive 2D educational web game to master **Reinforcement Learning** concepts. Built with Next.js 15, Framer Motion, and Supabase.

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-FF0055?logo=framer)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?logo=supabase)

---

## 🎮 Gameplay Overview

Each playthrough randomly selects **35 questions** from a pool of **128 Reinforcement Learning questions**. Answer correctly, survive the timer, chain combos, and climb the global leaderboard.

| Feature | Detail |
|---|---|
| ❤️ **Lives** | Start with 3 hearts — wrong answers cost one |
| ⏱️ **Dynamic Timer** | 15 s (steps 1–10) → 10 s (11–25) → 7 s (26–35) |
| 🔥 **Combo Streaks** | Consecutive correct answers multiply your score (up to 4.5×) |
| ✂️ **50/50 Power-Up** | Eliminates two wrong answer options (once per game) |
| 🛡️ **Shield Power-Up** | Absorbs the next heart loss (once per game) |
| 💥 **Scoring** | `(100 + timeLeft × 10) × comboMultiplier` |
| 🏆 **Leaderboard** | Top 3 all-time scores shown live, powered by Supabase |

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) — App Router, Server Actions, API Routes
- **UI**: [React 19](https://react.dev/) + [Tailwind CSS 3](https://tailwindcss.com/) — sci-fi / neon arcade theme
- **Animations**: [Framer Motion 12](https://www.framer.com/motion/) — screen shake, floating scores, confetti particles
- **Database**: [Supabase](https://supabase.com/) — PostgreSQL with Row Level Security
- **Sounds**: Web Audio API — zero external audio dependencies
- **Language**: TypeScript 5 (strict mode)

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- A [Supabase](https://supabase.com/) project (free tier works)

### 1. Clone & Install

```bash
git clone https://github.com/arad1367/rl-quest-educational-game.git
cd rl-quest-educational-game
npm install
```

### 2. Set Up Supabase

Run the schema in your **Supabase → SQL Editor**:

```sql
create table if not exists leaderboard (
  id uuid default gen_random_uuid() primary key,
  player_name text not null,
  score integer not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

create index if not exists leaderboard_score_idx on leaderboard (score desc);
alter table leaderboard enable row level security;

create policy "Anyone can read leaderboard"
  on leaderboard for select using (true);

create policy "Anyone can insert score"
  on leaderboard for insert
  with check (length(player_name) > 0 and length(player_name) <= 20 and score >= 0);
```

### 3. Configure Environment

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

> Find these in **Supabase → Project Settings → API**.

### 4. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎮

---

## 📁 Project Structure

```
rl-quest-educational-game/
├── app/
│   ├── api/
│   │   ├── questions/route.ts     # Reads CSV, returns 35 random questions
│   │   └── leaderboard/route.ts  # GET top-10 / POST new score
│   ├── globals.css                # Sci-fi theme, neon utilities
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Game.tsx                   # Central state machine
│   ├── StartScreen.tsx
│   ├── HUD.tsx                    # Hearts, circular timer, combo, score
│   ├── GameMap.tsx                # Robot avatar on platform track
│   ├── QuestionCard.tsx           # A/B/C/D buttons with reveal animation
│   ├── PowerUps.tsx               # 50/50 and Shield buttons
│   ├── Leaderboard.tsx            # Fixed top-right panel, auto-refreshes
│   ├── EndScreen.tsx              # Win/lose modal + name input
│   ├── FloatingScore.tsx          # Animated +250 COMBO! popups
│   ├── Confetti.tsx               # Canvas particle confetti
│   └── RobotSprite.tsx            # SVG robot avatar
├── lib/
│   ├── types.ts
│   ├── csv-parser.ts              # Server-side CSV parser
│   ├── supabase.ts                # Supabase client
│   ├── sounds.ts                  # Web Audio API sound effects
│   └── game-utils.ts              # Score calc, timer logic, combo labels
├── questions_120.csv              # 128 RL questions (pool)
├── supabase-schema.sql
└── .env.local.example
```

---

## 🗂️ Question Bank

The `questions_120.csv` file contains **128 Reinforcement Learning questions** covering:

- Core concepts: Agent, Environment, State, Action, Reward, Policy
- Algorithms: Q-Learning, DQN, PPO, Actor-Critic, SARSA
- Techniques: Exploration/Exploitation, Epsilon-Greedy, Replay Buffer
- Advanced: RLHF, Continuous Action Spaces, Model-Based RL, Bellman Equation

Each question has 4 options (A–D), a correct answer, and a fun fact shown after answering.

---

## ☁️ Deploying to Vercel

```bash
npx vercel
```

Or connect your GitHub repo in the [Vercel dashboard](https://vercel.com/new) and add these environment variables:

| Key | Value |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://your-project.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `your-anon-key` |

---

## 🧠 How Scoring Works

```
score = (100 + timeLeft × 10) × comboMultiplier
comboMultiplier = 1 + min(combo, 8) × 0.5   →  max 5×
```

Getting all 35 correct with max time and a full combo streak yields ~**26,250 points**.

---

## 👨‍💻 Author

**Pejman Ebrahimi** — Data Scientist · ML Engineer · AI Instructor

- 🌐 [giltech-megoldasok.com](https://giltech-megoldasok.com/)
- 🐙 [github.com/arad1367](https://github.com/arad1367)
- 📧 pejman.ebrahimi77@gmail.com

---

## 📄 License

MIT — feel free to fork, extend, and build your own RL quiz game!
