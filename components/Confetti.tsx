'use client'

import { useEffect, useRef } from 'react'

interface Props {
  active: boolean
  intensity?: 'small' | 'big'
}

const COLORS = ['#00FFFF', '#FFD700', '#00FF7F', '#FF69B4', '#BF40FF', '#FF6347', '#00BFFF', '#FF8C00']

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  color: string
  size: number
  alpha: number
  rotation: number
  rotationSpeed: number
  shape: 'square' | 'circle' | 'triangle'
}

export default function Confetti({ active, intensity = 'small' }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const animFrameRef = useRef<number>(0)
  const activeRef = useRef(false)

  useEffect(() => {
    if (active && !activeRef.current) {
      activeRef.current = true
      const count = intensity === 'big' ? 180 : 60
      const canvas = canvasRef.current
      if (!canvas) return

      particlesRef.current = Array.from({ length: count }, (_, i) => {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5
        const speed = intensity === 'big' ? 4 + Math.random() * 8 : 2 + Math.random() * 5
        return {
          x: canvas.width / 2,
          y: canvas.height / 2,
          vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 3,
          vy: Math.sin(angle) * speed - Math.random() * 6,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          size: 6 + Math.random() * 8,
          alpha: 1,
          rotation: Math.random() * 360,
          rotationSpeed: (Math.random() - 0.5) * 12,
          shape: (['square', 'circle', 'triangle'] as const)[Math.floor(Math.random() * 3)],
        }
      })
    } else if (!active) {
      activeRef.current = false
      particlesRef.current = []
    }
  }, [active, intensity])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    function draw() {
      if (!canvas || !ctx) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particlesRef.current = particlesRef.current.filter((p) => p.alpha > 0.01)

      for (const p of particlesRef.current) {
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.18
        p.vx *= 0.99
        p.alpha -= 0.012
        p.rotation += p.rotationSpeed

        ctx.save()
        ctx.globalAlpha = Math.max(0, p.alpha)
        ctx.fillStyle = p.color
        ctx.translate(p.x, p.y)
        ctx.rotate((p.rotation * Math.PI) / 180)

        if (p.shape === 'square') {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6)
        } else if (p.shape === 'circle') {
          ctx.beginPath()
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2)
          ctx.fill()
        } else {
          ctx.beginPath()
          ctx.moveTo(0, -p.size / 2)
          ctx.lineTo(p.size / 2, p.size / 2)
          ctx.lineTo(-p.size / 2, p.size / 2)
          ctx.closePath()
          ctx.fill()
        }
        ctx.restore()
      }

      animFrameRef.current = requestAnimationFrame(draw)
    }

    animFrameRef.current = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(animFrameRef.current)
      window.removeEventListener('resize', resize)
    }
  }, [])

  if (!active && particlesRef.current.length === 0) return null

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-40"
      style={{ mixBlendMode: 'screen' }}
    />
  )
}
