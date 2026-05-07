import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'RL Quest – Reinforcement Learning Challenge',
  description: 'An interactive 2D educational game to master Reinforcement Learning concepts.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-space-dark antialiased">{children}</body>
    </html>
  )
}
