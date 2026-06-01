"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { FloatingEmojis } from "@/components/floating-emojis"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MemoryGame } from "@/components/games/memory-game"
import { CatchHeartsGame } from "@/components/games/catch-hearts-game"
import { WhackKittyGame } from "@/components/games/whack-kitty-game"

export default function GamesPage() {
  const [activeGame, setActiveGame] = useState("memory")

  return (
    <div className="min-h-screen kawaii-gradient sparkle-bg">
      <FloatingEmojis />
      <Navigation />

      <main className="pt-4 pb-24 md:pt-28 md:pb-8 px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-black text-center text-primary mb-6">
            🎮 Mini Games 🎮
          </h1>

          <Tabs value={activeGame} onValueChange={setActiveGame} className="w-full">
            <TabsList className="grid grid-cols-3 w-full mb-6 bg-card/50 backdrop-blur-sm rounded-full p-1 border-4 border-primary/20">
              <TabsTrigger 
                value="memory" 
                className="rounded-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold"
              >
                <span className="mr-1">🃏</span> Memory
              </TabsTrigger>
              <TabsTrigger 
                value="catch" 
                className="rounded-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold"
              >
                <span className="mr-1">💖</span> Catch
              </TabsTrigger>
              <TabsTrigger 
                value="whack" 
                className="rounded-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground font-bold"
              >
                <span className="mr-1">🐱</span> Whack
              </TabsTrigger>
            </TabsList>

            <TabsContent value="memory">
              <MemoryGame />
            </TabsContent>
            
            <TabsContent value="catch">
              <CatchHeartsGame />
            </TabsContent>
            
            <TabsContent value="whack">
              <WhackKittyGame />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
