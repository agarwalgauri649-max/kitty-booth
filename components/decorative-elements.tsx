"use client"

import { useEffect, useState } from "react"

interface DecorativeItem {
  id: number
  type: "cat" | "cherry" | "bubble" | "dolphin"
  left: number
  top: number
  size: number
  opacity: number
  delay: number
}

const decorativeIcons = {
  cat: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="text-primary/20">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-5-9.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5S9.33 12 8.5 12 7 11.33 7 10.5zm7 0c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5-1.5-.67-1.5-1.5zM12 17.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/>
    </svg>
  ),
  cherry: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="text-primary/15">
      <circle cx="8" cy="16" r="4" />
      <circle cx="16" cy="18" r="3" />
      <path d="M8 12C8 8 10 4 14 2" stroke="currentColor" strokeWidth="1.5" fill="none" className="text-accent/20" />
      <path d="M16 15C16 12 14 8 12 4" stroke="currentColor" strokeWidth="1.5" fill="none" className="text-accent/20" />
    </svg>
  ),
  bubble: (
    <svg viewBox="0 0 24 24" fill="none" className="text-accent/15">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1" />
      <circle cx="8" cy="8" r="2" fill="currentColor" opacity="0.5" />
    </svg>
  ),
  dolphin: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="text-accent/20">
      <path d="M20.5 9.5c-1.5 0-3.5 1-5 3-1-1.5-3-2-5-2s-4 1-5 3c-1 2 0 4 2 5s5 1 7-1c1 1 3 2 5 1s3-3 2-5c-.5-1-1-2-1-4z" />
    </svg>
  ),
}

export function DecorativeElements() {
  const [elements, setElements] = useState<DecorativeItem[]>([])

  useEffect(() => {
    const types: DecorativeItem["type"][] = ["cat", "cherry", "bubble", "dolphin"]
    const generated: DecorativeItem[] = []
    
    // Generate fewer, tastefully placed decorative elements
    for (let i = 0; i < 8; i++) {
      generated.push({
        id: i,
        type: types[i % 4],
        left: 5 + (i * 12) + Math.random() * 8,
        top: 15 + Math.random() * 70,
        size: 20 + Math.random() * 16,
        opacity: 0.3 + Math.random() * 0.2,
        delay: Math.random() * 3,
      })
    }
    
    setElements(generated)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {elements.map((item) => (
        <div
          key={item.id}
          className="absolute animate-float"
          style={{
            left: `${item.left}%`,
            top: `${item.top}%`,
            width: `${item.size}px`,
            height: `${item.size}px`,
            opacity: item.opacity,
            animationDelay: `${item.delay}s`,
            animationDuration: `${4 + Math.random() * 2}s`,
          }}
        >
          {decorativeIcons[item.type]}
        </div>
      ))}
    </div>
  )
}
