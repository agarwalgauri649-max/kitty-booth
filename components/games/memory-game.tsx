"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { RotateCcw, Trophy } from "lucide-react"

const emojis = ["🎀", "💖", "✨", "🌸", "⭐", "🦋", "🍓", "🐱"]

interface MemoryCard {
  id: number
  emoji: string
  isFlipped: boolean
  isMatched: boolean
}

export function MemoryGame() {
  const [cards, setCards] = useState<MemoryCard[]>([])
  const [flippedCards, setFlippedCards] = useState<number[]>([])
  const [moves, setMoves] = useState(0)
  const [matches, setMatches] = useState(0)
  const [isLocked, setIsLocked] = useState(false)
  const [gameWon, setGameWon] = useState(false)

  const initializeGame = () => {
    const shuffledEmojis = [...emojis, ...emojis]
      .sort(() => Math.random() - 0.5)
      .map((emoji, index) => ({
        id: index,
        emoji,
        isFlipped: false,
        isMatched: false,
      }))
    setCards(shuffledEmojis)
    setFlippedCards([])
    setMoves(0)
    setMatches(0)
    setIsLocked(false)
    setGameWon(false)
  }

  useEffect(() => {
    initializeGame()
  }, [])

  const handleCardClick = (id: number) => {
    if (isLocked) return
    if (flippedCards.includes(id)) return
    if (cards[id].isMatched) return

    const newFlipped = [...flippedCards, id]
    setFlippedCards(newFlipped)

    if (newFlipped.length === 2) {
      setMoves((prev) => prev + 1)
      setIsLocked(true)

      const [first, second] = newFlipped
      if (cards[first].emoji === cards[second].emoji) {
        // Match!
        setTimeout(() => {
          setCards((prev) =>
            prev.map((card) =>
              card.id === first || card.id === second
                ? { ...card, isMatched: true }
                : card
            )
          )
          setMatches((prev) => {
            const newMatches = prev + 1
            if (newMatches === emojis.length) {
              setGameWon(true)
            }
            return newMatches
          })
          setFlippedCards([])
          setIsLocked(false)
        }, 500)
      } else {
        // No match
        setTimeout(() => {
          setFlippedCards([])
          setIsLocked(false)
        }, 1000)
      }
    }
  }

  return (
    <Card className="border-4 border-primary/30">
      <CardContent className="p-4 md:p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-4 text-sm font-bold">
            <span className="bg-primary/10 px-3 py-1 rounded-full text-primary">
              Moves: {moves}
            </span>
            <span className="bg-primary/10 px-3 py-1 rounded-full text-primary">
              Matches: {matches}/{emojis.length}
            </span>
          </div>
          <Button onClick={initializeGame} size="sm" variant="outline" className="rounded-full">
            <RotateCcw className="w-4 h-4 mr-1" /> Restart
          </Button>
        </div>

        {gameWon ? (
          <div className="text-center py-8">
            <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4 animate-bounce-soft" />
            <h2 className="text-2xl font-black text-primary mb-2">You Won! 🎉</h2>
            <p className="text-muted-foreground mb-4">
              Completed in {moves} moves!
            </p>
            <Button onClick={initializeGame} className="rounded-full">
              Play Again 💖
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-2 md:gap-3">
            {cards.map((card) => (
              <button
                key={card.id}
                onClick={() => handleCardClick(card.id)}
                disabled={card.isMatched || isLocked}
                className={`
                  aspect-square rounded-xl text-3xl md:text-4xl font-bold
                  transition-all duration-300 transform
                  ${
                    flippedCards.includes(card.id) || card.isMatched
                      ? "bg-card border-4 border-primary/30 rotate-0 scale-100"
                      : "bg-primary/80 border-4 border-primary rotate-0 scale-100 hover:scale-105"
                  }
                  ${card.isMatched ? "opacity-60" : ""}
                `}
              >
                {flippedCards.includes(card.id) || card.isMatched ? (
                  card.emoji
                ) : (
                  <span className="text-primary-foreground">?</span>
                )}
              </button>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
