"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { RotateCcw, Play } from "lucide-react"

interface Hole {
  id: number
  hasKitty: boolean
  isWhacked: boolean
}

export function WhackKittyGame() {
  const [holes, setHoles] = useState<Hole[]>(
    Array.from({ length: 9 }, (_, i) => ({ id: i, hasKitty: false, isWhacked: false }))
  )
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(30)
  const [isPlaying, setIsPlaying] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  const [highScore, setHighScore] = useState(0)
  const [combo, setCombo] = useState(0)

  const spawnKitty = useCallback(() => {
    const emptyHoles = holes.filter((h) => !h.hasKitty)
    if (emptyHoles.length === 0) return

    const randomHole = emptyHoles[Math.floor(Math.random() * emptyHoles.length)]
    
    setHoles((prev) =>
      prev.map((hole) =>
        hole.id === randomHole.id ? { ...hole, hasKitty: true, isWhacked: false } : hole
      )
    )

    // Auto-hide after random time
    setTimeout(() => {
      setHoles((prev) =>
        prev.map((hole) =>
          hole.id === randomHole.id ? { ...hole, hasKitty: false } : hole
        )
      )
      setCombo(0) // Reset combo if missed
    }, 800 + Math.random() * 600)
  }, [holes])

  useEffect(() => {
    if (!isPlaying || gameOver) return

    const spawnInterval = setInterval(() => {
      if (Math.random() > 0.3) {
        spawnKitty()
      }
    }, 600)

    return () => clearInterval(spawnInterval)
  }, [isPlaying, gameOver, spawnKitty])

  useEffect(() => {
    if (!isPlaying || gameOver) return

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setGameOver(true)
          setIsPlaying(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [isPlaying, gameOver])

  const whackKitty = (id: number) => {
    if (!isPlaying) return

    const hole = holes.find((h) => h.id === id)
    if (!hole?.hasKitty || hole.isWhacked) return

    setHoles((prev) =>
      prev.map((h) =>
        h.id === id ? { ...h, isWhacked: true, hasKitty: false } : h
      )
    )

    const newCombo = combo + 1
    setCombo(newCombo)
    const points = 10 * Math.min(newCombo, 5) // Max 5x multiplier
    setScore((prev) => prev + points)
  }

  const startGame = () => {
    setScore(0)
    setTimeLeft(30)
    setCombo(0)
    setHoles(Array.from({ length: 9 }, (_, i) => ({ id: i, hasKitty: false, isWhacked: false })))
    setGameOver(false)
    setIsPlaying(true)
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
          <div className="flex gap-2 text-sm font-bold flex-wrap">
            <span className="bg-primary/10 px-3 py-1 rounded-full text-primary">
              Score: {score}
            </span>
            <span className="bg-primary/10 px-3 py-1 rounded-full text-primary">
              Time: {timeLeft}s
            </span>
            {combo > 1 && (
              <span className="bg-yellow-200 px-3 py-1 rounded-full text-yellow-700 animate-bounce-soft">
                {combo}x Combo! ⚡
              </span>
            )}
          </div>
          <Button onClick={startGame} size="sm" variant="outline" className="rounded-full">
            <RotateCcw className="w-4 h-4 mr-1" /> Restart
          </Button>
        </div>

        <div className="relative bg-gradient-to-b from-green-200 to-green-300 rounded-2xl p-4 border-4 border-primary/20">
          {!isPlaying && !gameOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-primary/10 backdrop-blur-sm rounded-2xl z-10">
              <span className="text-6xl mb-4 animate-wiggle">🐱</span>
              <h3 className="text-xl font-black text-primary mb-2">Whack-a-Kitty!</h3>
              <p className="text-sm text-muted-foreground mb-4 text-center px-4">
                Tap the kitties when they pop up!<br />
                Build combos for bonus points!
              </p>
              <Button onClick={startGame} className="rounded-full">
                <Play className="w-4 h-4 mr-2" /> Start Game
              </Button>
            </div>
          )}

          {gameOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-primary/20 backdrop-blur-sm rounded-2xl z-10">
              <span className="text-6xl mb-4">🎉</span>
              <h3 className="text-2xl font-black text-primary mb-2">Time&apos;s Up!</h3>
              <p className="text-lg text-muted-foreground mb-1">
                Score: {score}
              </p>
              <p className="text-sm text-muted-foreground mb-4">
                High Score: {highScore}
              </p>
              <Button onClick={startGame} className="rounded-full">
                Play Again 🐱
              </Button>
            </div>
          )}

          {/* Game Grid */}
          <div className="grid grid-cols-3 gap-3">
            {holes.map((hole) => (
              <button
                key={hole.id}
                onClick={() => whackKitty(hole.id)}
                disabled={!isPlaying}
                className={`
                  aspect-square rounded-full
                  bg-gradient-to-b from-amber-700 to-amber-900
                  border-4 border-amber-600
                  flex items-center justify-center
                  transition-all duration-100
                  ${isPlaying ? "cursor-pointer hover:scale-105 active:scale-95" : "cursor-default"}
                  relative overflow-hidden
                `}
              >
                {/* Hole shadow */}
                <div className="absolute inset-2 rounded-full bg-amber-950 opacity-50" />
                
                {/* Kitty */}
                <div
                  className={`
                    absolute text-4xl md:text-5xl transition-all duration-150
                    ${hole.hasKitty && !hole.isWhacked ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}
                  `}
                >
                  🐱
                </div>

                {/* Whack effect */}
                {hole.isWhacked && (
                  <span className="absolute text-3xl animate-ping">💥</span>
                )}
              </button>
            ))}
          </div>
        </div>

        <p className="text-xs text-center text-muted-foreground mt-3">
          🐱 = +10 points × combo (max 5x)
        </p>
      </CardContent>
    </Card>
  )
}
