"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { FloatingEmojis } from "@/components/floating-emojis"
import { DecorativeElements } from "@/components/decorative-elements"
import { Camera, Gamepad2, Calculator, Clock, CheckSquare, StickyNote, Sparkles, Heart, GraduationCap, Play } from "lucide-react"

const features = [
  {
    title: "Photobooth",
    description: "Capture memories with beautiful filters",
    icon: Camera,
    href: "/photobooth",
    gradient: "from-pink-200 to-rose-200",
  },
  {
    title: "Mini Games",
    description: "Test your knowledge with fun quizzes",
    icon: Gamepad2,
    href: "/games",
    gradient: "from-blue-200 to-cyan-200",
  },
  {
    title: "Calculator",
    description: "Quick calculations, beautifully designed",
    icon: Calculator,
    href: "/calculator",
    gradient: "from-violet-200 to-purple-200",
  },
  {
    title: "Study Timer",
    description: "Stay focused with pomodoro sessions",
    icon: Clock,
    href: "/timer",
    gradient: "from-sky-200 to-blue-200",
  },
  {
    title: "To-Do List",
    description: "Organize your tasks effortlessly",
    icon: CheckSquare,
    href: "/todos",
    gradient: "from-emerald-200 to-teal-200",
  },
  {
    title: "Notes",
    description: "Capture your thoughts beautifully",
    icon: StickyNote,
    href: "/notes",
    gradient: "from-amber-200 to-orange-200",
  },
  {
    title: "Aspirant Hub",
    description: "Resources for exam preparation",
    icon: GraduationCap,
    href: "/aspirant",
    gradient: "from-indigo-200 to-blue-200",
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen kawaii-gradient sparkle-bg">
      <FloatingEmojis />
      <DecorativeElements />
      <Navigation />
      
      <main className="pt-4 pb-24 md:pt-28 md:pb-8 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          
          {/* Hero Section */}
          <section className="text-center mb-16">
            <div className="relative inline-block mb-8">
              <div className="bg-card p-5 pb-14 rounded-2xl shadow-xl transform hover:scale-[1.02] transition-all duration-500 border border-border/50">
                <div className="w-56 h-56 md:w-72 md:h-72 bg-gradient-to-br from-pink-100 via-white to-blue-100 rounded-xl flex items-center justify-center overflow-hidden">
                  <div className="text-center">
                    <span className="text-7xl md:text-8xl block mb-3">🐱</span>
                    <div className="flex justify-center gap-3">
                      <span className="text-2xl animate-sparkle">✨</span>
                      <span className="text-2xl animate-heart-beat">💖</span>
                      <span className="text-2xl animate-sparkle" style={{ animationDelay: "0.5s" }}>✨</span>
                    </div>
                  </div>
                </div>
                <p className="absolute bottom-4 left-0 right-0 text-center font-bold text-base text-primary">
                  Kitty Booth
                </p>
              </div>
              
              <span className="absolute -top-3 -right-3 text-2xl animate-wiggle">⭐</span>
              <span className="absolute -bottom-1 -left-3 text-xl animate-float">🌸</span>
            </div>

            <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4 tracking-tight text-balance">
              Welcome to Kitty Booth
              <span className="inline-block ml-2 text-primary">🎀</span>
            </h1>
            
            <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto mb-8 text-pretty">
              Your companion for creativity, productivity, and study. 
              Everything you need, beautifully designed.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/photobooth">
                <Button size="lg" className="rounded-full text-base px-6 py-5 font-semibold shadow-lg hover:scale-105 transition-transform">
                  <Camera className="w-5 h-5 mr-2" />
                  Open Photobooth
                  <Sparkles className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/aspirant">
                <Button size="lg" variant="outline" className="rounded-full text-base px-6 py-5 font-semibold border-2 hover:bg-secondary hover:scale-105 transition-transform">
                  <GraduationCap className="w-5 h-5 mr-2" />
                  Study Resources
                  <Heart className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </section>

          {/* Video Section */}
          <section className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-center mb-6 text-foreground">
              <span className="text-primary">✨</span> Featured Content <span className="text-primary">✨</span>
            </h2>
            
            <div className="max-w-3xl mx-auto">
              <Card className="overflow-hidden border border-border/50 shadow-lg">
                <CardContent className="p-0">
                  <div className="relative aspect-video bg-gradient-to-br from-pink-50 via-white to-blue-50">
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4 hover:scale-110 transition-transform cursor-pointer">
                        <Play className="w-8 h-8 text-primary ml-1" />
                      </div>
                      <p className="text-sm text-muted-foreground font-medium">Cat Compilation</p>
                      <p className="text-xs text-muted-foreground/70 mt-1">Adorable moments to brighten your day</p>
                    </div>
                    {/* Decorative corners */}
                    <div className="absolute top-4 left-4 text-2xl opacity-60">🐱</div>
                    <div className="absolute top-4 right-4 text-2xl opacity-60">🐾</div>
                    <div className="absolute bottom-4 left-4 text-2xl opacity-60">💖</div>
                    <div className="absolute bottom-4 right-4 text-2xl opacity-60">✨</div>
                  </div>
                </CardContent>
              </Card>
              <p className="text-center text-xs text-muted-foreground mt-3">
                Inspired by Pinterest cat videos
              </p>
            </div>
          </section>

          {/* Features Grid */}
          <section className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold text-center mb-8 text-foreground">
              Explore Features
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {features.map((feature) => (
                <Link key={feature.href} href={feature.href}>
                  <Card className="h-full group hover:scale-[1.02] transition-all duration-300 hover:shadow-lg border border-border/50 overflow-hidden">
                    <CardContent className="p-4 md:p-5">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                        <feature.icon className="w-6 h-6 text-foreground/70" />
                      </div>
                      <h3 className="font-semibold text-sm md:text-base mb-1 text-foreground group-hover:text-primary transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-xs text-muted-foreground hidden md:block">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </section>

          {/* Stats Section */}
          <section className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-border/50 shadow-sm mb-16">
            <h2 className="text-lg md:text-xl font-semibold text-center mb-6 text-foreground">
              Why Kitty Booth?
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              {[
                { stat: "10+", label: "Photo Filters", icon: "🎨" },
                { stat: "3", label: "Mini Games", icon: "🎮" },
                { stat: "100+", label: "GK Questions", icon: "📚" },
                { stat: "∞", label: "Possibilities", icon: "💫" },
              ].map((item, i) => (
                <div key={i} className="p-3">
                  <span className="text-2xl mb-2 block">{item.icon}</span>
                  <span className="text-2xl md:text-3xl font-bold text-primary block">{item.stat}</span>
                  <span className="text-xs text-muted-foreground">{item.label}</span>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 bg-card/90 backdrop-blur-sm border-t border-border/50 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xl">🐱</span>
              <span className="font-semibold text-foreground">Kitty Booth</span>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <Link href="/photobooth" className="hover:text-primary transition-colors">Photobooth</Link>
              <Link href="/games" className="hover:text-primary transition-colors">Games</Link>
              <Link href="/timer" className="hover:text-primary transition-colors">Timer</Link>
              <Link href="/aspirant" className="hover:text-primary transition-colors">Study Hub</Link>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-xs text-muted-foreground">
                Created with 💖 by <span className="text-primary font-medium">Rati Agarwal</span>
              </p>
              <p className="text-xs text-muted-foreground/70 mt-1">
                © {new Date().getFullYear()} Kitty Booth
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
