"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { FloatingEmojis } from "@/components/floating-emojis"
import { Play, Pause, RotateCcw, Coffee, BookOpen, Settings } from "lucide-react"
import { Progress } from "@/components/ui/progress"

type SessionType = "focus" | "shortBreak" | "longBreak"

const presets = {
  focus: { minutes: 25, label: "Focus Time", emoji: "📚", color: "from-pink-300 to-rose-300" },
  shortBreak: { minutes: 5, label: "Short Break", emoji: "☕", color: "from-green-200 to-emerald-200" },
  longBreak: { minutes: 15, label: "Long Break", emoji: "🌸", color: "from-blue-200 to-cyan-200" },
}

export default function TimerPage() {
  const [sessionType, setSessionType] = useState<SessionType>("focus")
  const [timeLeft, setTimeLeft] = useState(presets.focus.minutes * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [sessionsCompleted, setSessionsCompleted] = useState(0)
  const [showSettings, setShowSettings] = useState(false)
  const [customMinutes, setCustomMinutes] = useState({
    focus: 25,
    shortBreak: 5,
    longBreak: 15,
  })

  const totalTime = customMinutes[sessionType] * 60
  const progress = ((totalTime - timeLeft) / totalTime) * 100

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const playSound = useCallback(() => {
    const audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
    const notes = [523.25, 659.25, 783.99, 1046.50]
    
    notes.forEach((freq, i) => {
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()
      
      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)
      
      oscillator.frequency.setValueAtTime(freq, audioContext.currentTime + i * 0.2)
      oscillator.type = "sine"
      
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime + i * 0.2)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + i * 0.2 + 0.3)
      
      oscillator.start(audioContext.currentTime + i * 0.2)
      oscillator.stop(audioContext.currentTime + i * 0.2 + 0.3)
    })
  }, [])

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1)
      }, 1000)
    } else if (timeLeft === 0 && isRunning) {
      playSound()
      setIsRunning(false)
      
      if (sessionType === "focus") {
        setSessionsCompleted((prev) => prev + 1)
        // Auto-suggest break
        const newType = (sessionsCompleted + 1) % 4 === 0 ? "longBreak" : "shortBreak"
        setSessionType(newType)
        setTimeLeft(customMinutes[newType] * 60)
      } else {
        setSessionType("focus")
        setTimeLeft(customMinutes.focus * 60)
      }
    }

    return () => clearInterval(interval)
  }, [isRunning, timeLeft, sessionType, sessionsCompleted, customMinutes, playSound])

  const toggleTimer = () => {
    setIsRunning((prev) => !prev)
  }

  const resetTimer = () => {
    setIsRunning(false)
    setTimeLeft(customMinutes[sessionType] * 60)
  }

  const switchSession = (type: SessionType) => {
    setSessionType(type)
    setTimeLeft(customMinutes[type] * 60)
    setIsRunning(false)
  }

  const updateCustomTime = (type: SessionType, minutes: number) => {
    setCustomMinutes((prev) => ({ ...prev, [type]: minutes }))
    if (sessionType === type && !isRunning) {
      setTimeLeft(minutes * 60)
    }
  }

  const currentPreset = presets[sessionType]

  return (
    <div className="min-h-screen kawaii-gradient sparkle-bg">
      <FloatingEmojis />
      <Navigation />

      <main className="pt-4 pb-24 md:pt-28 md:pb-8 px-4 relative z-10">
        <div className="max-w-lg mx-auto">
          <h1 className="text-3xl md:text-4xl font-black text-center text-primary mb-6">
            ⏰ Study Timer ⏰
          </h1>

          {/* Session Type Selector */}
          <div className="flex gap-2 mb-6 justify-center">
            {(Object.keys(presets) as SessionType[]).map((type) => (
              <Button
                key={type}
                variant={sessionType === type ? "default" : "outline"}
                onClick={() => switchSession(type)}
                className="rounded-full font-bold"
                size="sm"
              >
                <span className="mr-1">{presets[type].emoji}</span>
                {presets[type].label}
              </Button>
            ))}
          </div>

          {/* Main Timer Card */}
          <Card className="border-4 border-primary/30 overflow-hidden mb-6">
            <CardContent className="p-6 md:p-8">
              {/* Timer Display */}
              <div className={`bg-gradient-to-br ${currentPreset.color} rounded-3xl p-8 text-center mb-6`}>
                <span className="text-6xl block mb-4">{currentPreset.emoji}</span>
                <h2 className="text-lg font-bold text-foreground/70 mb-2">
                  {currentPreset.label}
                </h2>
                <div className="text-7xl md:text-8xl font-black text-foreground">
                  {formatTime(timeLeft)}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-6">
                <Progress value={progress} className="h-4 rounded-full" />
                <p className="text-xs text-center text-muted-foreground mt-2">
                  {Math.round(progress)}% complete
                </p>
              </div>

              {/* Controls */}
              <div className="flex gap-4 justify-center">
                <Button
                  onClick={resetTimer}
                  variant="outline"
                  size="lg"
                  className="rounded-full w-14 h-14"
                >
                  <RotateCcw className="w-6 h-6" />
                </Button>
                <Button
                  onClick={toggleTimer}
                  size="lg"
                  className="rounded-full w-20 h-20 text-2xl animate-pulse-glow"
                >
                  {isRunning ? (
                    <Pause className="w-8 h-8" />
                  ) : (
                    <Play className="w-8 h-8 ml-1" />
                  )}
                </Button>
                <Button
                  onClick={() => setShowSettings(!showSettings)}
                  variant="outline"
                  size="lg"
                  className="rounded-full w-14 h-14"
                >
                  <Settings className="w-6 h-6" />
                </Button>
              </div>

              {/* Settings Panel */}
              {showSettings && (
                <div className="mt-6 p-4 bg-secondary/50 rounded-2xl border-2 border-primary/20">
                  <h3 className="font-bold text-primary mb-4 text-center">⚙️ Timer Settings</h3>
                  <div className="space-y-4">
                    {(Object.keys(presets) as SessionType[]).map((type) => (
                      <div key={type} className="flex items-center justify-between">
                        <span className="font-medium flex items-center gap-2">
                          {presets[type].emoji} {presets[type].label}
                        </span>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateCustomTime(type, Math.max(1, customMinutes[type] - 5))}
                            className="rounded-full w-8 h-8 p-0"
                          >
                            -
                          </Button>
                          <span className="w-12 text-center font-bold">
                            {customMinutes[type]}m
                          </span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateCustomTime(type, customMinutes[type] + 5)}
                            className="rounded-full w-8 h-8 p-0"
                          >
                            +
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Stats */}
          <Card className="border-4 border-primary/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-around text-center">
                <div>
                  <BookOpen className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="text-2xl font-black text-primary">{sessionsCompleted}</p>
                  <p className="text-xs text-muted-foreground">Sessions Done</p>
                </div>
                <div className="w-px h-12 bg-border" />
                <div>
                  <Coffee className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="text-2xl font-black text-primary">
                    {Math.floor(sessionsCompleted / 4)}
                  </p>
                  <p className="text-xs text-muted-foreground">Long Breaks</p>
                </div>
                <div className="w-px h-12 bg-border" />
                <div>
                  <span className="text-3xl block mb-1">🔥</span>
                  <p className="text-2xl font-black text-primary">
                    {sessionsCompleted * customMinutes.focus}
                  </p>
                  <p className="text-xs text-muted-foreground">Minutes</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <p className="text-center text-sm text-muted-foreground mt-4">
            💖 You&apos;re doing amazing! Keep it up! 💖
          </p>
        </div>
      </main>
    </div>
  )
}
