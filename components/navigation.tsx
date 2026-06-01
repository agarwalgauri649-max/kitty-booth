"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Camera, Gamepad2, Calculator, Clock, CheckSquare, StickyNote } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/", label: "Home", icon: Home, emoji: "🏠" },
  { href: "/photobooth", label: "Photobooth", icon: Camera, emoji: "📸" },
  { href: "/games", label: "Games", icon: Gamepad2, emoji: "🎮" },
  { href: "/calculator", label: "Calculator", icon: Calculator, emoji: "🔢" },
  { href: "/timer", label: "Study Timer", icon: Clock, emoji: "⏰" },
  { href: "/todos", label: "To-Do", icon: CheckSquare, emoji: "✅" },
  { href: "/notes", label: "Notes", icon: StickyNote, emoji: "📝" },
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-xl border-t-4 border-primary/30 md:top-0 md:bottom-auto md:border-t-0 md:border-b-4">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo - Hidden on mobile */}
          <Link href="/" className="hidden md:flex items-center gap-2 group">
            <span className="text-3xl animate-wiggle">🎀</span>
            <span className="font-black text-xl text-primary tracking-tight">
              Kitty Booth
            </span>
            <span className="text-xl animate-bounce-soft">✨</span>
          </Link>

          {/* Navigation Items */}
          <div className="flex items-center justify-around w-full md:w-auto md:gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex flex-col md:flex-row items-center gap-0.5 md:gap-2 px-2 md:px-4 py-2 rounded-2xl transition-all duration-300",
                    "hover:bg-primary/10 hover:scale-105",
                    isActive && "bg-primary/20 scale-105 animate-pulse-glow"
                  )}
                >
                  <span className="text-lg md:hidden">{item.emoji}</span>
                  <item.icon className={cn(
                    "w-4 h-4 md:w-5 md:h-5 hidden md:block",
                    isActive ? "text-primary" : "text-muted-foreground"
                  )} />
                  <span className={cn(
                    "text-[10px] md:text-sm font-bold",
                    isActive ? "text-primary" : "text-muted-foreground"
                  )}>
                    {item.label}
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}
