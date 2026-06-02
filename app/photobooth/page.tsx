"use client"

import { useRef, useState, useCallback, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { FloatingEmojis } from "@/components/floating-emojis"
import { Camera, Download, RotateCcw, Sparkles, X, Move, ZoomIn, ZoomOut, RotateCw } from "lucide-react"

const filters = [
  { id: "none", name: "Normal", emoji: "✨", filter: "", description: "Original look" },
  { id: "soft-glow", name: "Soft Glow", emoji: "🌟", filter: "brightness(1.15) contrast(0.95) saturate(1.1) blur(0.3px)", description: "Dreamy soft look" },
  { id: "dreamy-pink", name: "Dreamy Pink", emoji: "💖", filter: "saturate(1.2) hue-rotate(-15deg) brightness(1.1) contrast(0.95)", description: "Soft pink tones" },
  { id: "pastel-blue", name: "Pastel Blue", emoji: "💙", filter: "saturate(0.9) hue-rotate(15deg) brightness(1.1) contrast(0.9)", description: "Cool blue tones" },
  { id: "vintage-film", name: "Vintage Film", emoji: "📷", filter: "sepia(0.35) contrast(1.1) brightness(0.95) saturate(1.1)", description: "Classic film look" },
  { id: "kawaii-cat", name: "Kawaii Cat", emoji: "🐱", filter: "saturate(1.3) brightness(1.15) contrast(0.9) hue-rotate(-5deg)", description: "Cute enhanced colors" },
  { id: "monochrome", name: "Monochrome", emoji: "🖤", filter: "grayscale(1) contrast(1.15) brightness(1.05)", description: "Classic black & white" },
  { id: "warm-sunset", name: "Warm Sunset", emoji: "🌅", filter: "sepia(0.25) saturate(1.4) brightness(1.05) hue-rotate(-10deg)", description: "Golden hour warmth" },
  { id: "cool-breeze", name: "Cool Breeze", emoji: "❄️", filter: "hue-rotate(10deg) saturate(0.85) brightness(1.1) contrast(0.95)", description: "Fresh cool tones" },
  { id: "retro-pop", name: "Retro Pop", emoji: "🎨", filter: "contrast(1.25) saturate(1.4) brightness(1.05)", description: "Bold vibrant colors" },
]

const stickerCategories = [
  {
    name: "Cats",
    stickers: ["🐱", "😺", "😸", "😹", "😻", "🙀", "😿", "😾", "🐈", "🐈‍⬛"]
  },
  {
    name: "Cute",
    stickers: ["🎀", "💖", "✨", "🌸", "⭐", "🦋", "💕", "🌷", "🍓", "🍰"]
  },
  {
    name: "Fun",
    stickers: ["👑", "🎭", "🎪", "🎨", "🎬", "🎤", "🎧", "🎸", "🎹", "🎺"]
  }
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
  const [selectedSticker, setSelectedSticker] = useState<number | null>(null)
  const [draggedSticker, setDraggedSticker] = useState<number | null>(null)
  const [activeCategory, setActiveCategory] = useState(0)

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

    ctx.filter = getFilterStyle() || "none"
    ctx.save()
    ctx.scale(-1, 1)
    ctx.drawImage(video, -canvas.width, 0, canvas.width, canvas.height)
    ctx.restore()
    ctx.filter = "none"

    placedStickers.forEach((sticker) => {
      ctx.save()
      const x = (sticker.x / 100) * canvas.width
      const y = (sticker.y / 100) * canvas.height
      ctx.translate(x, y)
      ctx.rotate((sticker.rotation * Math.PI) / 180)
      ctx.font = `${48 * sticker.scale}px serif`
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
      for (let c = 3; c > 0; c--) {
        setCountdown(c)
        await new Promise((r) => setTimeout(r, 1000))
      }
      setCountdown(null)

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
      x: 40 + Math.random() * 20,
      y: 40 + Math.random() * 20,
      scale: 1,
      rotation: 0,
    }
    setPlacedStickers((prev) => [...prev, newSticker])
    setSelectedSticker(newSticker.id)
  }

  const removeSticker = (id: number) => {
    setPlacedStickers((prev) => prev.filter((s) => s.id !== id))
    if (selectedSticker === id) setSelectedSticker(null)
  }

  const clearStickers = () => {
    setPlacedStickers([])
    setSelectedSticker(null)
  }

  const updateSticker = (id: number, updates: Partial<PlacedSticker>) => {
    setPlacedStickers((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updates } : s))
    )
  }

  const handleStickerMouseDown = (e: React.MouseEvent, id: number) => {
    e.preventDefault()
    e.stopPropagation()
    setSelectedSticker(id)
    setDraggedSticker(id)
  }

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (draggedSticker === null || !containerRef.current) return
    
    const rect = containerRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    
    updateSticker(draggedSticker, {
      x: Math.max(5, Math.min(95, x)),
      y: Math.max(5, Math.min(95, y)),
    })
  }, [draggedSticker])

  const handleMouseUp = useCallback(() => {
    setDraggedSticker(null)
  }, [])

  useEffect(() => {
    if (draggedSticker !== null) {
      window.addEventListener("mousemove", handleMouseMove)
      window.addEventListener("mouseup", handleMouseUp)
      return () => {
        window.removeEventListener("mousemove", handleMouseMove)
        window.removeEventListener("mouseup", handleMouseUp)
      }
    }
  }, [draggedSticker, handleMouseMove, handleMouseUp])

  const handleTouchStart = (e: React.TouchEvent, id: number) => {
    e.stopPropagation()
    setSelectedSticker(id)
    setDraggedSticker(id)
  }

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (draggedSticker === null || !containerRef.current) return
    e.preventDefault()
    
    const touch = e.touches[0]
    const rect = containerRef.current.getBoundingClientRect()
    const x = ((touch.clientX - rect.left) / rect.width) * 100
    const y = ((touch.clientY - rect.top) / rect.height) * 100
    
    updateSticker(draggedSticker, {
      x: Math.max(5, Math.min(95, x)),
      y: Math.max(5, Math.min(95, y)),
    })
  }, [draggedSticker])

  const handleTouchEnd = useCallback(() => {
    setDraggedSticker(null)
  }, [])

  useEffect(() => {
    if (draggedSticker !== null) {
      window.addEventListener("touchmove", handleTouchMove, { passive: false })
      window.addEventListener("touchend", handleTouchEnd)
      return () => {
        window.removeEventListener("touchmove", handleTouchMove)
        window.removeEventListener("touchend", handleTouchEnd)
      }
    }
  }, [draggedSticker, handleTouchMove, handleTouchEnd])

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

    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, polaroidCanvas.width, polaroidCanvas.height)

    ctx.strokeStyle = "#e0b4c8"
    ctx.lineWidth = 3
    ctx.strokeRect(2, 2, polaroidCanvas.width - 4, polaroidCanvas.height - 4)

    let loadedCount = 0
    photoStrip.forEach((photo, index) => {
      const img = new Image()
      img.crossOrigin = "anonymous"
      img.onload = () => {
        const y = padding + index * (photoHeight + gap)
        ctx.drawImage(img, padding, y, photoWidth, photoHeight)
        loadedCount++

        if (loadedCount === photoStrip.length) {
          ctx.fillStyle = "#d88ba8"
          ctx.font = "bold 14px system-ui, sans-serif"
          ctx.textAlign = "center"
          ctx.fillText("Kitty Booth", polaroidCanvas.width / 2, polaroidCanvas.height - 30)
          ctx.font = "11px system-ui, sans-serif"
          ctx.fillStyle = "#888"
          ctx.fillText(new Date().toLocaleDateString(), polaroidCanvas.width / 2, polaroidCanvas.height - 12)

          const link = document.createElement("a")
          link.download = `kitty-booth-${Date.now()}.png`
          link.href = polaroidCanvas.toDataURL("image/png")
          link.click()
        }
      }
      img.src = photo.dataUrl
    })
  }

  const selectedStickerData = placedStickers.find(s => s.id === selectedSticker)

  return (
    <div className="min-h-screen kawaii-gradient sparkle-bg">
      <FloatingEmojis />
      <Navigation />

      <main className="pt-4 pb-24 md:pt-28 md:pb-8 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-6">
            <Camera className="w-6 h-6 inline mr-2 text-primary" />
            Photobooth
          </h1>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Camera View */}
            <div className="lg:col-span-2 space-y-4">
              <Card className="overflow-hidden border border-border/50">
                <CardContent className="p-0">
                  <div
                    ref={containerRef}
                    className="relative aspect-[4/3] bg-gradient-to-br from-pink-50 to-blue-50"
                  >
                    {cameraError ? (
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                        <span className="text-5xl mb-4">📷</span>
                        <p className="text-primary font-medium text-sm">{cameraError}</p>
                        <Button onClick={startCamera} className="mt-4 rounded-full" size="sm">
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
                            className={`absolute cursor-move select-none transition-shadow ${
                              selectedSticker === sticker.id ? "ring-2 ring-primary ring-offset-2 rounded-lg" : ""
                            }`}
                            style={{
                              left: `${sticker.x}%`,
                              top: `${sticker.y}%`,
                              transform: `translate(-50%, -50%) rotate(${sticker.rotation}deg) scale(${sticker.scale})`,
                              fontSize: "2.5rem",
                              touchAction: "none",
                            }}
                            onMouseDown={(e) => handleStickerMouseDown(e, sticker.id)}
                            onTouchStart={(e) => handleTouchStart(e, sticker.id)}
                          >
                            {sticker.emoji}
                          </div>
                        ))}

                        {/* Countdown overlay */}
                        {countdown && (
                          <div className="absolute inset-0 flex items-center justify-center bg-primary/20 backdrop-blur-sm">
                            <span className="text-8xl font-bold text-white drop-shadow-lg animate-bounce-soft">
                              {countdown}
                            </span>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>

              <canvas ref={canvasRef} className="hidden" />

              {/* Sticker Controls */}
              {selectedSticker && selectedStickerData && (
                <Card className="border border-border/50">
                  <CardContent className="p-3">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Move className="w-4 h-4" />
                        <span>Editing: {selectedStickerData.emoji}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateSticker(selectedSticker, { scale: Math.max(0.5, selectedStickerData.scale - 0.2) })}
                          className="rounded-full w-8 h-8 p-0"
                        >
                          <ZoomOut className="w-3 h-3" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateSticker(selectedSticker, { scale: Math.min(2.5, selectedStickerData.scale + 0.2) })}
                          className="rounded-full w-8 h-8 p-0"
                        >
                          <ZoomIn className="w-3 h-3" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateSticker(selectedSticker, { rotation: selectedStickerData.rotation + 15 })}
                          className="rounded-full w-8 h-8 p-0"
                        >
                          <RotateCw className="w-3 h-3" />
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => removeSticker(selectedSticker)}
                          className="rounded-full w-8 h-8 p-0"
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Filters */}
              <Card className="border border-border/50">
                <CardContent className="p-4">
                  <h3 className="font-semibold text-sm text-foreground mb-3 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-primary" /> Filters
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {filters.map((filter) => (
                      <Button
                        key={filter.id}
                        variant={activeFilter === filter.id ? "default" : "outline"}
                        size="sm"
                        onClick={() => setActiveFilter(filter.id)}
                        className="rounded-full text-xs"
                        title={filter.description}
                      >
                        <span className="mr-1">{filter.emoji}</span>
                        {filter.name}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Stickers */}
              <Card className="border border-border/50">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-sm text-foreground flex items-center gap-2">
                      🐱 Stickers
                    </h3>
                    <Button variant="ghost" size="sm" onClick={clearStickers} className="text-xs text-muted-foreground h-7">
                      <RotateCcw className="w-3 h-3 mr-1" /> Clear All
                    </Button>
                  </div>
                  
                  {/* Category Tabs */}
                  <div className="flex gap-1 mb-3">
                    {stickerCategories.map((cat, idx) => (
                      <Button
                        key={cat.name}
                        variant={activeCategory === idx ? "default" : "ghost"}
                        size="sm"
                        onClick={() => setActiveCategory(idx)}
                        className="text-xs h-7 rounded-full"
                      >
                        {cat.name}
                      </Button>
                    ))}
                  </div>
                  
                  <div className="flex flex-wrap gap-1">
                    {stickerCategories[activeCategory].stickers.map((sticker, i) => (
                      <button
                        key={i}
                        onClick={() => addSticker(sticker)}
                        className="text-2xl hover:scale-125 transition-transform p-2 hover:bg-secondary rounded-lg"
                      >
                        {sticker}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    Tap to add, drag to move, use controls to resize/rotate
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Photo Strip & Controls */}
            <div className="space-y-4">
              <Button
                onClick={startPhotoStrip}
                disabled={isCapturing || !!cameraError}
                size="lg"
                className="w-full rounded-full py-6 text-base font-semibold shadow-lg"
              >
                <Camera className="w-5 h-5 mr-2" />
                {isCapturing ? "Capturing..." : "Take 4 Photos"}
              </Button>

              <Card className="border border-border/50 overflow-hidden">
                <CardContent className="p-4">
                  <h3 className="font-semibold text-sm text-foreground mb-3 text-center">Photo Strip</h3>
                  
                  <div className="bg-card border border-border/50 rounded-xl p-3 space-y-2">
                    {photoStrip.length === 0 ? (
                      <div className="text-center py-8 text-muted-foreground">
                        <span className="text-3xl block mb-2">📷</span>
                        <p className="text-xs">Photos will appear here</p>
                      </div>
                    ) : (
                      photoStrip.map((photo, i) => (
                        <div key={photo.id} className="relative">
                          <img
                            src={photo.dataUrl}
                            alt={`Photo ${i + 1}`}
                            className="w-full rounded-lg border border-border/50"
                          />
                          <span className="absolute bottom-1 right-1 bg-card/90 backdrop-blur-sm text-xs font-medium px-2 py-0.5 rounded-full text-foreground">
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
                        className="w-full rounded-full text-sm"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download Strip
                      </Button>
                      <Button
                        onClick={() => setPhotoStrip([])}
                        variant="ghost"
                        className="w-full rounded-full text-sm"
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
