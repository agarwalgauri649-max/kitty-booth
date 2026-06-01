"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { FloatingEmojis } from "@/components/floating-emojis"
import { Camera, Gamepad2, Calculator, Clock, CheckSquare, StickyNote, Sparkles, Heart } from "lucide-react"

const features = [
  {
    title: "Photobooth",
    description: "Take cute photos with kawaii filters & stickers!",
    icon: Camera,
    href: "/photobooth",
    emoji: "📸",
    color: "from-pink-300 to-rose-300",
  },
  {
    title: "Mini Games",
    description: "Play adorable games and challenge yourself!",
    icon: Gamepad2,
    href: "/games",
    emoji: "🎮",
    color: "from-purple-300 to-pink-300",
  },
  {
    title: "Calculator",
    description: "A super cute calculator for all your math!",
    icon: Calculator,
    href: "/calculator",
    emoji: "🔢",
    color: "from-yellow-200 to-orange-200",
  },
  {
    title: "Study Timer",
    description: "Stay focused with pomodoro sessions!",
    icon: Clock,
    href: "/timer",
    emoji: "⏰",
    color: "from-blue-200 to-cyan-200",
  },
  {
    title: "To-Do List",
    description: "Track your tasks with cute checkboxes!",
    icon: CheckSquare,
    href: "/todos",
    emoji: "✅",
    color: "from-green-200 to-emerald-200",
  },
  {
    title: "Notes",
    description: "Jot down your thoughts in style!",
    icon: StickyNote,
    href: "/notes",
    emoji: "📝",
    color: "from-amber-200 to-yellow-200",
  },
]

const marqueeText = "✨ Welcome to Kitty Booth! 🎀 The cutest app ever! 💖 Take photos! 📸 Play games! 🎮 Stay productive! ⏰ Have fun! 🌸 "

export default function HomePage() {
  return (
    <div className="min-h-screen kawaii-gradient sparkle-bg">
      <FloatingEmojis />
      <Navigation />
      
      {/* Main Content */}
      <main className="pt-4 pb-24 md:pt-28 md:pb-8 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          
          {/* Hero Section */}
          <section className="text-center mb-12">
            {/* Polaroid Hero */}
            <div className="relative inline-block mb-8">
              <div className="bg-card p-4 pb-16 rounded-lg shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500 animate-pulse-glow">
                <div className="w-64 h-64 md:w-80 md:h-80 bg-gradient-to-br from-pink-200 via-rose-100 to-pink-300 rounded-lg flex items-center justify-center overflow-hidden">
                  <div className="text-center">
                    <span className="text-8xl md:text-9xl block mb-2 animate-bounce-soft">🎀</span>
                    <div className="flex justify-center gap-2">
                      <span className="text-3xl animate-sparkle">✨</span>
                      <span className="text-3xl animate-heart-beat">💖</span>
                      <span className="text-3xl animate-sparkle" style={{ animationDelay: "0.5s" }}>✨</span>
                    </div>
                  </div>
                </div>
                <p className="absolute bottom-4 left-0 right-0 text-center font-black text-lg text-primary">
                  Kitty Booth 💕
                </p>
              </div>
              
              {/* Decorative elements */}
              <span className="absolute -top-4 -right-4 text-4xl animate-wiggle">⭐</span>
              <span className="absolute -bottom-2 -left-4 text-3xl animate-float">🌸</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-black text-primary mb-4 tracking-tight text-balance">
              Welcome to Kitty Booth!
              <span className="inline-block ml-2 animate-wiggle">🎀</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 text-pretty">
              Your cutest kawaii companion for photos, games, and productivity! 
              Everything you need wrapped in pink and sparkles! ✨
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/photobooth">
                <Button size="lg" className="rounded-full text-lg px-8 py-6 font-bold shadow-lg hover:scale-105 transition-transform bg-primary hover:bg-primary/90">
                  <Camera className="w-5 h-5 mr-2" />
                  Start Photobooth
                  <Sparkles className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="/games">
                <Button size="lg" variant="outline" className="rounded-full text-lg px-8 py-6 font-bold border-4 border-primary/30 hover:bg-primary/10 hover:scale-105 transition-transform">
                  <Gamepad2 className="w-5 h-5 mr-2" />
                  Play Games
                  <Heart className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </section>

          {/* Marquee */}
          <div className="overflow-hidden bg-primary/10 rounded-full py-3 mb-12 border-2 border-primary/20">
            <div className="animate-marquee whitespace-nowrap flex">
              <span className="text-lg font-bold text-primary mx-4">{marqueeText}</span>
              <span className="text-lg font-bold text-primary mx-4">{marqueeText}</span>
            </div>
          </div>

          {/* Features Grid */}
          <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-black text-center mb-8 text-primary">
              <span className="animate-sparkle inline-block">✨</span>
              {" "}Explore Features{" "}
              <span className="animate-sparkle inline-block" style={{ animationDelay: "0.3s" }}>✨</span>
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {features.map((feature) => (
                <Link key={feature.href} href={feature.href}>
                  <Card className="h-full group hover:scale-105 transition-all duration-300 hover:shadow-xl border-4 border-transparent hover:border-primary/30 overflow-hidden">
                    <CardContent className="p-4 md:p-6">
                      <div className={`w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                        <span className="text-2xl md:text-3xl">{feature.emoji}</span>
                      </div>
                      <h3 className="font-black text-lg md:text-xl mb-2 text-foreground group-hover:text-primary transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-muted-foreground hidden md:block">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>

          {/* Fun Stats */}
          <section className="bg-card/50 backdrop-blur-sm rounded-3xl p-6 md:p-8 border-4 border-primary/20">
            <h2 className="text-xl md:text-2xl font-black text-center mb-6 text-primary">
              🌟 Why You&apos;ll Love Kitty Booth 🌟
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              {[
                { stat: "7+", label: "Cute Filters", emoji: "🎨" },
                { stat: "16", label: "Fun Stickers", emoji: "🌸" },
                { stat: "3", label: "Mini Games", emoji: "🎮" },
                { stat: "∞", label: "Cuteness!", emoji: "💖" },
              ].map((item, i) => (
                <div key={i} className="p-4">
                  <span className="text-3xl mb-2 block">{item.emoji}</span>
                  <span className="text-3xl md:text-4xl font-black text-primary block">{item.stat}</span>
                  <span className="text-sm text-muted-foreground font-bold">{item.label}</span>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>
    </div>
  )
}
