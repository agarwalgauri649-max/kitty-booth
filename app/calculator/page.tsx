"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { FloatingEmojis } from "@/components/floating-emojis"
import { Delete, Divide, X, Minus, Plus, Equal } from "lucide-react"

export default function CalculatorPage() {
  const [display, setDisplay] = useState("0")
  const [previousValue, setPreviousValue] = useState<number | null>(null)
  const [operation, setOperation] = useState<string | null>(null)
  const [waitingForOperand, setWaitingForOperand] = useState(false)

  const inputDigit = (digit: string) => {
    if (waitingForOperand) {
      setDisplay(digit)
      setWaitingForOperand(false)
    } else {
      setDisplay(display === "0" ? digit : display + digit)
    }
  }

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay("0.")
      setWaitingForOperand(false)
      return
    }
    if (!display.includes(".")) {
      setDisplay(display + ".")
    }
  }

  const clear = () => {
    setDisplay("0")
    setPreviousValue(null)
    setOperation(null)
    setWaitingForOperand(false)
  }

  const backspace = () => {
    if (display.length === 1) {
      setDisplay("0")
    } else {
      setDisplay(display.slice(0, -1))
    }
  }

  const performOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display)

    if (previousValue === null) {
      setPreviousValue(inputValue)
    } else if (operation) {
      const currentValue = previousValue
      let result = 0

      switch (operation) {
        case "+":
          result = currentValue + inputValue
          break
        case "-":
          result = currentValue - inputValue
          break
        case "×":
          result = currentValue * inputValue
          break
        case "÷":
          result = inputValue !== 0 ? currentValue / inputValue : 0
          break
      }

      setDisplay(String(result))
      setPreviousValue(result)
    }

    setWaitingForOperand(true)
    setOperation(nextOperation)
  }

  const calculate = () => {
    if (!operation || previousValue === null) return

    const inputValue = parseFloat(display)
    let result = 0

    switch (operation) {
      case "+":
        result = previousValue + inputValue
        break
      case "-":
        result = previousValue - inputValue
        break
      case "×":
        result = previousValue * inputValue
        break
      case "÷":
        result = inputValue !== 0 ? previousValue / inputValue : 0
        break
    }

    setDisplay(String(result))
    setPreviousValue(null)
    setOperation(null)
    setWaitingForOperand(true)
  }

  const toggleSign = () => {
    const value = parseFloat(display)
    setDisplay(String(-value))
  }

  const percentage = () => {
    const value = parseFloat(display)
    setDisplay(String(value / 100))
  }

  const CalcButton = ({
    children,
    onClick,
    variant = "number",
    className = "",
  }: {
    children: React.ReactNode
    onClick: () => void
    variant?: "number" | "operator" | "function" | "equal"
    className?: string
  }) => {
    const baseStyles =
      "h-16 md:h-20 rounded-2xl font-bold text-xl md:text-2xl transition-all duration-200 hover:scale-105 active:scale-95 border-4"
    const variants = {
      number: "bg-card border-primary/20 text-foreground hover:bg-primary/10",
      operator: "bg-primary/20 border-primary/30 text-primary hover:bg-primary/30",
      function: "bg-secondary border-primary/20 text-secondary-foreground hover:bg-primary/10",
      equal: "bg-primary border-primary text-primary-foreground hover:bg-primary/90",
    }

    return (
      <button onClick={onClick} className={`${baseStyles} ${variants[variant]} ${className}`}>
        {children}
      </button>
    )
  }

  return (
    <div className="min-h-screen kawaii-gradient sparkle-bg">
      <FloatingEmojis />
      <Navigation />

      <main className="pt-4 pb-24 md:pt-28 md:pb-8 px-4 relative z-10">
        <div className="max-w-md mx-auto">
          <h1 className="text-3xl md:text-4xl font-black text-center text-primary mb-6">
            🔢 Calculator 🔢
          </h1>

          <Card className="border-4 border-primary/30 overflow-hidden">
            <CardContent className="p-4 md:p-6">
              {/* Display */}
              <div className="bg-gradient-to-r from-pink-100 to-rose-100 rounded-2xl p-4 mb-4 border-4 border-primary/20">
                <div className="text-right">
                  {previousValue !== null && operation && (
                    <div className="text-sm text-muted-foreground mb-1">
                      {previousValue} {operation}
                    </div>
                  )}
                  <div className="text-4xl md:text-5xl font-black text-primary truncate">
                    {display}
                  </div>
                </div>
              </div>

              {/* Cute decorations */}
              <div className="flex justify-center gap-2 mb-4">
                <span className="text-2xl animate-bounce-soft">🎀</span>
                <span className="text-2xl animate-sparkle">✨</span>
                <span className="text-2xl animate-heart-beat">💖</span>
                <span className="text-2xl animate-sparkle" style={{ animationDelay: "0.5s" }}>✨</span>
                <span className="text-2xl animate-bounce-soft" style={{ animationDelay: "0.3s" }}>🎀</span>
              </div>

              {/* Buttons */}
              <div className="grid grid-cols-4 gap-2 md:gap-3">
                <CalcButton variant="function" onClick={clear}>
                  AC
                </CalcButton>
                <CalcButton variant="function" onClick={toggleSign}>
                  ±
                </CalcButton>
                <CalcButton variant="function" onClick={percentage}>
                  %
                </CalcButton>
                <CalcButton variant="operator" onClick={() => performOperation("÷")}>
                  <Divide className="w-6 h-6 mx-auto" />
                </CalcButton>

                <CalcButton onClick={() => inputDigit("7")}>7</CalcButton>
                <CalcButton onClick={() => inputDigit("8")}>8</CalcButton>
                <CalcButton onClick={() => inputDigit("9")}>9</CalcButton>
                <CalcButton variant="operator" onClick={() => performOperation("×")}>
                  <X className="w-6 h-6 mx-auto" />
                </CalcButton>

                <CalcButton onClick={() => inputDigit("4")}>4</CalcButton>
                <CalcButton onClick={() => inputDigit("5")}>5</CalcButton>
                <CalcButton onClick={() => inputDigit("6")}>6</CalcButton>
                <CalcButton variant="operator" onClick={() => performOperation("-")}>
                  <Minus className="w-6 h-6 mx-auto" />
                </CalcButton>

                <CalcButton onClick={() => inputDigit("1")}>1</CalcButton>
                <CalcButton onClick={() => inputDigit("2")}>2</CalcButton>
                <CalcButton onClick={() => inputDigit("3")}>3</CalcButton>
                <CalcButton variant="operator" onClick={() => performOperation("+")}>
                  <Plus className="w-6 h-6 mx-auto" />
                </CalcButton>

                <CalcButton onClick={() => inputDigit("0")} className="col-span-1">
                  0
                </CalcButton>
                <CalcButton onClick={inputDecimal}>.</CalcButton>
                <CalcButton variant="function" onClick={backspace}>
                  <Delete className="w-6 h-6 mx-auto" />
                </CalcButton>
                <CalcButton variant="equal" onClick={calculate}>
                  <Equal className="w-6 h-6 mx-auto" />
                </CalcButton>
              </div>
            </CardContent>
          </Card>

          <p className="text-center text-sm text-muted-foreground mt-4">
            ✨ Math has never been this cute! ✨
          </p>
        </div>
      </main>
    </div>
  )
}
