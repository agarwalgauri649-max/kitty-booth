"use client"

import { useRef, useState, useCallback, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { FloatingEmojis } from "@/components/floating-emojis"
import { Camera, Download, RotateCcw, Sparkles, X } from "lucide-react"

const filters = [
  { id: "none", name: "Normal", emoji: "✨", filter: "" },
  { id: "pinky", name: "Pinky", emoji: "💖", filter: "saturate(1.2) hue-rotate(-10deg) brightness(1.1)" },
  { id: "dreamy", name: "Dreamy", emoji: "🌸", filter: "contrast(0.9) brightness(1.2) saturate(0.9) blur(0.5px)" },
  { id: "vintage", name: "Vintage", emoji: "📷", filter: "sepia(0.4) contrast(1.1) brightness(0.95)" },
  { id: "noir", name: "Noir", emoji: "🖤", filter: "grayscale(1) contrast(1.2)" },
  { id: "comic", name: "Comic", emoji: "💥", filter: "contrast(1.5) saturate(1.3)" },
  { id: "cool", name: "Cool", emoji: "❄️", filter: "hue-rotate(20deg) saturate(0.9) brightness(1.05)" },
  { id: "warm", name: "Warm", emoji: "🌅", filter: "sepia(0.2) saturate(1.3) brightness(1.05)" },
]

const stickers = [
  "🎀", "💖", "✨", "🌸", "⭐", "🦋", "💕", "🌷",
  "🍓", "🍰", "🎂", "🍭", "🌈", "☁️", "🐱", "🐰"
]

interface PlacedSticker {
  id: number
  emoji: string
  x: number
  y: number
  scale: number
  rotation: number
}

interface PhotoStrip {
  id: number
  dataUrl: string
}

export default function PhotoboothPage() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [activeFilter, setActiveFilter] = useState("none")
  const [placedStickers, setPlacedStickers] = useState<PlacedSticker[]>([])
  const [photoStrip, setPhotoStrip] = useState<PhotoStrip[]>([])
  const [countdown, setCountdown] = useState<number | null>(null)
  const [isCapturing, setIsCapturing] = useState(false)
  const [cameraError, setCameraError] = useState<string | null>(null)

  const startCamera = useCallback(async () => {
    try {
      setCameraError(null)
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      })
      setStream(mediaStream)
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
      }
    } catch (err) {
      console.error("Camera error:", err)
      setCameraError("Could not access camera. Please allow camera permissions!")
    }
  }, [])

  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop())
      setStream(null)
    }
  }, [stream])

  useEffect(() => {
    startCamera()
    return () => {
      stopCamera()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const getFilterStyle = () => {
    const filter = filters.find((f) => f.id === activeFilter)
    return filter?.filter || ""
  }

  const playShutterSound = () => {
    const audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()
    
    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)
    
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime)
    oscillator.frequency.exponentialRampToValueAtTime(200, audioContext.currentTime + 0.1)
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1)
    
    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + 0.1)
  }

  const capturePhoto = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return null

    const video = videoRef.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return null

    canvas.width = video.videoWidth || 640
    canvas.height = video.videoHeight || 480

    // Apply filter to canvas
    ctx.filter = getFilterStyle() || "none"
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
    ctx.filter = "none"

    // Draw stickers
    placedStickers.forEach((sticker) => {
      ctx.save()
      const x = (sticker.x / 100) * canvas.width
      const y = (sticker.y / 100) * canvas.height
      ctx.translate(x, y)
      ctx.rotate((sticker.rotation * Math.PI) / 180)
      ctx.font = `${40 * sticker.scale}px serif`
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      ctx.fillText(sticker.emoji, 0, 0)
      ctx.restore()
    })

    playShutterSound()
    return canvas.toDataURL("image/png")
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [placedStickers, activeFilter])

  const startPhotoStrip = async () => {
    if (isCapturing) return
    setIsCapturing(true)
    setPhotoStrip([])

    for (let i = 0; i < 4; i++) {
      // Countdown
      for (let c = 3; c > 0; c--) {
        setCountdown(c)
        await new Promise((r) => setTimeout(r, 1000))
      }
      setCountdown(null)

      // Capture
      const dataUrl = capturePhoto()
      if (dataUrl) {
        setPhotoStrip((prev) => [...prev, { id: Date.now() + i, dataUrl }])
      }

      if (i < 3) {
        await new Promise((r) => setTimeout(r, 500))
      }
    }

    setIsCapturing(false)
  }

  const addSticker = (emoji: string) => {
    const newSticker: PlacedSticker = {
      id: Date.now(),
      emoji,
      x: 30 + Math.random() * 40,
      y: 30 + Math.random() * 40,
      scale: 1,
      rotation: Math.random() * 30 - 15,
    }
    setPlacedStickers((prev) => [...prev, newSticker])
  }

  const removeSticker = (id: number) => {
    setPlacedStickers((prev) => prev.filter((s) => s.id !== id))
  }

  const clearStickers = () => {
    setPlacedStickers([])
  }

  const downloadPolaroid = () => {
    if (photoStrip.length === 0) return

    const polaroidCanvas = document.createElement("canvas")
    const ctx = polaroidCanvas.getContext("2d")
    if (!ctx) return

    const photoWidth = 200
    const photoHeight = 150
    const padding = 20
    const gap = 10

    polaroidCanvas.width = photoWidth + padding * 2
    polaroidCanvas.height = (photoHeight + gap) * 4 + padding * 2 + 60

    // Draw white polaroid background
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, polaroidCanvas.width, polaroidCanvas.height)

    // Draw border
    ctx.strokeStyle = "#ffb6c1"
    ctx.lineWidth = 4
    ctx.strokeRect(2, 2, polaroidCanvas.width - 4, polaroidCanvas.height - 4)

    // Draw photos
    let loadedCount = 0
    photoStrip.forEach((photo, index) => {
      const img = new Image()
      img.crossOrigin = "anonymous"
      img.onload = () => {
        const y = padding + index * (photoHeight + gap)
        ctx.drawImage(img, padding, y, photoWidth, photoHeight)
        loadedCount++

        if (loadedCount === photoStrip.length) {
          // Draw text at bottom
          ctx.fillStyle = "#ff69b4"
          ctx.font = "bold 16px Comic Sans MS, cursive"
          ctx.textAlign = "center"
          ctx.fillText("✨ Kitty Booth ✨", polaroidCanvas.width / 2, polaroidCanvas.height - 30)
          ctx.font = "12px Comic Sans MS, cursive"
          ctx.fillText("💖 " + new Date().toLocaleDateString() + " 💖", polaroidCanvas.width / 2, polaroidCanvas.height - 12)

          // Download
          const link = document.createElement("a")
          link.download = `kitty-booth-${Date.now()}.png`
          link.href = polaroidCanvas.toDataURL("image/png")
          link.click()
        }
      }
      img.src = photo.dataUrl
    })
  }

  return (
    <div className="min-h-screen kawaii-gradient sparkle-bg">
      <FloatingEmojis />
      <Navigation />

      <main className="pt-4 pb-24 md:pt-28 md:pb-8 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-black text-center text-primary mb-6">
            📸 Photobooth 📸
          </h1>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Camera View */}
            <div className="lg:col-span-2">
              <Card className="overflow-hidden border-4 border-primary/30">
                <CardContent className="p-0">
                  <div
                    ref={containerRef}
                    className="relative aspect-[4/3] bg-gradient-to-br from-pink-200 to-rose-200"
                  >
                    {cameraError ? (
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                        <span className="text-6xl mb-4">📷</span>
                        <p className="text-primary font-bold">{cameraError}</p>
                        <Button onClick={startCamera} className="mt-4 rounded-full">
                          Try Again
                        </Button>
                      </div>
                    ) : (
                      <>
                        <video
                          ref={videoRef}
                          autoPlay
                          playsInline
                          muted
                          className="absolute inset-0 w-full h-full object-cover"
                          style={{ filter: getFilterStyle(), transform: "scaleX(-1)" }}
                        />
                        
                        {/* Stickers overlay */}
                        {placedStickers.map((sticker) => (
                          <div
                            key={sticker.id}
                            className="absolute cursor-pointer hover:scale-110 transition-transform group"
                            style={{
                              left: `${sticker.x}%`,
                              top: `${sticker.y}%`,
                              transform: `translate(-50%, -50%) rotate(${sticker.rotation}deg) scale(${sticker.scale})`,
                              fontSize: "2.5rem",
                            }}
                            onClick={() => removeSticker(sticker.id)}
                          >
                            {sticker.emoji}
                            <span className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground rounded-full w-5 h-5 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                              <X className="w-3 h-3" />
                            </span>
                          </div>
                        ))}

                        {/* Countdown overlay */}
                        {countdown && (
                          <div className="absolute inset-0 flex items-center justify-center bg-primary/30 backdrop-blur-sm">
                            <span className="text-9xl font-black text-card animate-bounce-soft">
                              {countdown}
                            </span>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Hidden canvas for capture */}
              <canvas ref={canvasRef} className="hidden" />

              {/* Filters */}
              <Card className="mt-4 border-4 border-primary/20">
                <CardContent className="p-4">
                  <h3 className="font-bold text-primary mb-3 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" /> Filters
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {filters.map((filter) => (
                      <Button
                        key={filter.id}
                        variant={activeFilter === filter.id ? "default" : "outline"}
                        size="sm"
                        onClick={() => setActiveFilter(filter.id)}
                        className="rounded-full"
                      >
                        <span className="mr-1">{filter.emoji}</span>
                        {filter.name}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Stickers */}
              <Card className="mt-4 border-4 border-primary/20">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-primary flex items-center gap-2">
                      🌸 Stickers
                    </h3>
                    <Button variant="ghost" size="sm" onClick={clearStickers} className="text-muted-foreground">
                      <RotateCcw className="w-4 h-4 mr-1" /> Clear
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {stickers.map((sticker, i) => (
                      <button
                        key={i}
                        onClick={() => addSticker(sticker)}
                        className="text-2xl hover:scale-125 transition-transform p-2 hover:bg-primary/10 rounded-xl"
                      >
                        {sticker}
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Photo Strip & Controls */}
            <div className="space-y-4">
              {/* Capture Button */}
              <Button
                onClick={startPhotoStrip}
                disabled={isCapturing || !!cameraError}
                size="lg"
                className="w-full rounded-full py-6 text-lg font-bold animate-pulse-glow"
              >
                <Camera className="w-6 h-6 mr-2" />
                {isCapturing ? "Capturing..." : "Take 4 Photos!"}
                <span className="ml-2">📸</span>
              </Button>

              {/* Photo Strip */}
              <Card className="border-4 border-primary/30 overflow-hidden">
                <CardContent className="p-4">
                  <h3 className="font-bold text-primary mb-3 text-center">🎀 Photo Strip 🎀</h3>
                  
                  <div className="bg-card border-4 border-primary/20 rounded-xl p-3 space-y-2">
                    {photoStrip.length === 0 ? (
                      <div className="text-center py-8 text-muted-foreground">
                        <span className="text-4xl block mb-2">📷</span>
                        <p className="text-sm">Take photos to see them here!</p>
                      </div>
                    ) : (
                      photoStrip.map((photo, i) => (
                        <div key={photo.id} className="relative">
                          <img
                            src={photo.dataUrl}
                            alt={`Photo ${i + 1}`}
                            className="w-full rounded-lg border-2 border-primary/20"
                            style={{ transform: "scaleX(-1)" }}
                          />
                          <span className="absolute bottom-1 right-1 bg-card/80 backdrop-blur-sm text-xs font-bold px-2 py-1 rounded-full text-primary">
                            #{i + 1}
                          </span>
                        </div>
                      ))
                    )}
                  </div>

                  {photoStrip.length > 0 && (
                    <div className="mt-4 space-y-2">
                      <Button
                        onClick={downloadPolaroid}
                        variant="outline"
                        className="w-full rounded-full border-2 border-primary/30"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download Polaroid 💕
                      </Button>
                      <Button
                        onClick={() => setPhotoStrip([])}
                        variant="ghost"
                        className="w-full rounded-full"
                      >
                        <RotateCcw className="w-4 h-4 mr-2" />
                        Clear & Retake
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
