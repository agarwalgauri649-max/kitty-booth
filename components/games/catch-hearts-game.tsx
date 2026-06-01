"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { RotateCcw, Play, Pause } from "lucide-react"

interface FallingItem {
  id: number
  x: number
  y: number
  emoji: string
  isHeart: boolean
  speed: number
}

export function CatchHeartsGame() {
  const [playerX, setPlayerX] = useState(50)
  const [items, setItems] = useState<FallingItem[]>([])
  const [score, setScore] = useState(0)
  const [lives, setLives] = useState(3)
  const [isPlaying, setIsPlaying] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  const [highScore, setHighScore] = useState(0)
  const gameRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<number>()

  const hearts = ["💖", "💕", "💗", "💝", "🌸", "⭐", "✨"]
  const skulls = ["💀", "👻", "🖤"]

  const spawnItem = useCallback(() => {
    const isHeart = Math.random() > 0.3
    const newItem: FallingItem = {
      id: Date.now() + Math.random(),
      x: Math.random() * 80 + 10,
      y: -10,
      emoji: isHeart
        ? hearts[Math.floor(Math.random() * hearts.length)]
        : skulls[Math.floor(Math.random() * skulls.length)],
      isHeart,
      speed: 1 + Math.random() * 2,
    }
    setItems((prev) => [...prev, newItem])
  }, [])

  const gameLoop = useCallback(() => {
    setItems((prev) => {
      const updated = prev
        .map((item) => ({
          ...item,
          y: item.y + item.speed,
        }))
        .filter((item) => {
          // Check if caught by player
          if (item.y > 80 && item.y < 95) {
            const distance = Math.abs(item.x - playerX)
            if (distance < 12) {
              if (item.isHeart) {
                setScore((s) => s + 10)
              } else {
                setLives((l) => {
                  const newLives = l - 1
                  if (newLives <= 0) {
                    setGameOver(true)
                    setIsPlaying(false)
                  }
                  return newLives
                })
              }
              return false
            }
          }
          // Remove if off screen
          return item.y < 110
        })
      return updated
    })

    if (Math.random() < 0.03) {
      spawnItem()
    }
  }, [playerX, spawnItem])

  useEffect(() => {
    if (!isPlaying || gameOver) return

    const interval = setInterval(gameLoop, 50)
    return () => clearInterval(interval)
  }, [isPlaying, gameOver, gameLoop])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isPlaying) return
      if (e.key === "ArrowLeft") {
        setPlayerX((prev) => Math.max(5, prev - 5))
      } else if (e.key === "ArrowRight") {
        setPlayerX((prev) => Math.min(95, prev + 5))
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isPlaying])

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isPlaying || !gameRef.current) return
    const rect = gameRef.current.getBoundingClientRect()
    const x = ((e.touches[0].clientX - rect.left) / rect.width) * 100
    setPlayerX(Math.max(5, Math.min(95, x)))
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isPlaying || !gameRef.current) return
    const rect = gameRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    setPlayerX(Math.max(5, Math.min(95, x)))
  }

  const startGame = () => {
    setScore(0)
    setLives(3)
    setItems([])
    setGameOver(false)
    setIsPlaying(true)
    setPlayerX(50)
  }

  const togglePause = () => {
    setIsPlaying((prev) => !prev)
  }

  useEffect(() => {
    if (gameOver && score > highScore) {
      setHighScore(score)
    }
  }, [gameOver, score, highScore])

  return (
    <Card className="border-4 border-primary/30">
      <CardContent className="p-4 md:p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-2 text-sm font-bold">
            <span className="bg-primary/10 px-3 py-1 rounded-full text-primary">
              Score: {score}
            </span>
            <span className="bg-primary/10 px-3 py-1 rounded-full text-primary">
              Lives: {"💖".repeat(lives)}
            </span>
          </div>
          <div className="flex gap-2">
            {isPlaying && (
              <Button onClick={togglePause} size="sm" variant="outline" className="rounded-full">
                <Pause className="w-4 h-4" />
              </Button>
            )}
            <Button onClick={startGame} size="sm" variant="outline" className="rounded-full">
              <RotateCcw className="w-4 h-4 mr-1" /> Restart
            </Button>
          </div>
        </div>

        <div
          ref={gameRef}
          onTouchMove={handleTouchMove}
          onMouseMove={handleMouseMove}
          className="relative w-full h-80 bg-gradient-to-b from-pink-100 to-pink-200 rounded-2xl overflow-hidden border-4 border-primary/20 cursor-none"
        >
          {!isPlaying && !gameOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-primary/10 backdrop-blur-sm">
              <span className="text-6xl mb-4 animate-bounce-soft">💖</span>
              <h3 className="text-xl font-black text-primary mb-2">Catch the Hearts!</h3>
              <p className="text-sm text-muted-foreground mb-4 text-center px-4">
                Move to catch hearts, avoid skulls!<br />
                Use arrow keys or touch/mouse.
              </p>
              <Button onClick={startGame} className="rounded-full">
                <Play className="w-4 h-4 mr-2" /> Start Game
              </Button>
            </div>
          )}

          {gameOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-primary/20 backdrop-blur-sm">
              <span className="text-6xl mb-4">😢</span>
              <h3 className="text-2xl font-black text-primary mb-2">Game Over!</h3>
              <p className="text-lg text-muted-foreground mb-1">
                Score: {score}
              </p>
              <p className="text-sm text-muted-foreground mb-4">
                High Score: {highScore}
              </p>
              <Button onClick={startGame} className="rounded-full">
                Play Again 💖
              </Button>
            </div>
          )}

          {/* Falling items */}
          {items.map((item) => (
            <div
              key={item.id}
              className="absolute text-3xl transition-none"
              style={{
                left: `${item.x}%`,
                top: `${item.y}%`,
                transform: "translate(-50%, -50%)",
              }}
            >
              {item.emoji}
            </div>
          ))}

          {/* Player */}
          <div
            className="absolute bottom-2 text-4xl transition-all duration-75"
            style={{
              left: `${playerX}%`,
              transform: "translateX(-50%)",
            }}
          >
            🧺
          </div>
        </div>

        <p className="text-xs text-center text-muted-foreground mt-3">
          💖 = +10 points | 💀 = -1 life
        </p>
      </CardContent>
    </Card>
  )
}
