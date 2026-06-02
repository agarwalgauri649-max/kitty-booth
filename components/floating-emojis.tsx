"use client"

import { useEffect, useState } from "react"

const floatingItems = [
  { emoji: "🐱", delay: 0 },
  { emoji: "💖", delay: 1 },
  { emoji: "✨", delay: 2 },
  { emoji: "🌸", delay: 3 },
  { emoji: "🐾", delay: 4 },
  { emoji: "💫", delay: 5 },
]

interface FloatingEmoji {
  id: number
  emoji: string
  left: number
  delay: number
  duration: number
  size: number
}

export function FloatingEmojis() {
  const [emojis, setEmojis] = useState<FloatingEmoji[]>([])

  useEffect(() => {
    const generated = floatingItems.map((item, i) => ({
      id: i,
      emoji: item.emoji,
      left: 8 + (i * 15) + Math.random() * 5,
      delay: item.delay,
      duration: 4 + Math.random() * 3,
      size: 14 + Math.random() * 10,
    }))
    setEmojis(generated)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {emojis.map((item) => (
        <div
          key={item.id}
          className="absolute animate-float"
          style={{
            left: `${item.left}%`,
            top: `${20 + Math.random() * 60}%`,
            animationDelay: `${item.delay}s`,
            animationDuration: `${item.duration}s`,
            fontSize: `${item.size}px`,
            opacity: 0.4,
          }}
        >
          {item.emoji}
        </div>
      ))}
    </div>
  )
}
