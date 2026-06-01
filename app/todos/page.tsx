"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Navigation } from "@/components/navigation"
import { FloatingEmojis } from "@/components/floating-emojis"
import { Checkbox } from "@/components/ui/checkbox"
import { Plus, Trash2, Star, Sparkles } from "lucide-react"

interface Todo {
  id: number
  text: string
  completed: boolean
  starred: boolean
  createdAt: Date
}

const categories = [
  { id: "all", label: "All", emoji: "🌸" },
  { id: "active", label: "Active", emoji: "✨" },
  { id: "completed", label: "Done", emoji: "✅" },
  { id: "starred", label: "Starred", emoji: "⭐" },
]

export default function TodosPage() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [newTodo, setNewTodo] = useState("")
  const [filter, setFilter] = useState("all")

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("kitty-todos")
    if (saved) {
      setTodos(JSON.parse(saved))
    }
  }, [])

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("kitty-todos", JSON.stringify(todos))
  }, [todos])

  const addTodo = () => {
    if (!newTodo.trim()) return
    const todo: Todo = {
      id: Date.now(),
      text: newTodo.trim(),
      completed: false,
      starred: false,
      createdAt: new Date(),
    }
    setTodos((prev) => [todo, ...prev])
    setNewTodo("")
  }

  const toggleComplete = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const toggleStar = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, starred: !todo.starred } : todo
      )
    )
  }

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed))
  }

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed
    if (filter === "completed") return todo.completed
    if (filter === "starred") return todo.starred
    return true
  })

  const completedCount = todos.filter((t) => t.completed).length
  const totalCount = todos.length
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0

  return (
    <div className="min-h-screen kawaii-gradient sparkle-bg">
      <FloatingEmojis />
      <Navigation />

      <main className="pt-4 pb-24 md:pt-28 md:pb-8 px-4 relative z-10">
        <div className="max-w-lg mx-auto">
          <h1 className="text-3xl md:text-4xl font-black text-center text-primary mb-6">
            ✅ To-Do List ✅
          </h1>

          {/* Add Todo */}
          <Card className="border-4 border-primary/30 mb-6">
            <CardContent className="p-4">
              <div className="flex gap-2">
                <Input
                  value={newTodo}
                  onChange={(e) => setNewTodo(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addTodo()}
                  placeholder="Add a new task... 🌸"
                  className="rounded-full border-2 border-primary/20 focus:border-primary"
                />
                <Button onClick={addTodo} className="rounded-full shrink-0">
                  <Plus className="w-5 h-5" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Progress */}
          <Card className="border-4 border-primary/20 mb-6">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-primary">Progress</span>
                <span className="text-sm font-bold text-muted-foreground">
                  {completedCount}/{totalCount} tasks
                </span>
              </div>
              <div className="h-4 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-pink-400 to-rose-400 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
              {progress === 100 && totalCount > 0 && (
                <p className="text-center text-sm text-primary mt-2 animate-bounce-soft">
                  🎉 All done! You&apos;re amazing! 🎉
                </p>
              )}
            </CardContent>
          </Card>

          {/* Filter Tabs */}
          <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <Button
                key={cat.id}
                variant={filter === cat.id ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(cat.id)}
                className="rounded-full font-bold shrink-0"
              >
                <span className="mr-1">{cat.emoji}</span>
                {cat.label}
              </Button>
            ))}
          </div>

          {/* Todo List */}
          <Card className="border-4 border-primary/30">
            <CardContent className="p-4">
              {filteredTodos.length === 0 ? (
                <div className="text-center py-8">
                  <span className="text-6xl block mb-4">🌸</span>
                  <p className="text-muted-foreground">
                    {filter === "all"
                      ? "No tasks yet! Add one above!"
                      : `No ${filter} tasks!`}
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {filteredTodos.map((todo) => (
                    <div
                      key={todo.id}
                      className={`
                        flex items-center gap-3 p-3 rounded-2xl border-2 transition-all duration-200
                        ${todo.completed
                          ? "bg-secondary/50 border-transparent"
                          : "bg-card border-primary/20 hover:border-primary/40"
                        }
                      `}
                    >
                      <Checkbox
                        checked={todo.completed}
                        onCheckedChange={() => toggleComplete(todo.id)}
                        className="rounded-full w-6 h-6 border-2 border-primary data-[state=checked]:bg-primary"
                      />
                      <span
                        className={`flex-1 font-medium ${
                          todo.completed
                            ? "line-through text-muted-foreground"
                            : "text-foreground"
                        }`}
                      >
                        {todo.text}
                      </span>
                      <div className="flex gap-1">
                        <button
                          onClick={() => toggleStar(todo.id)}
                          className={`p-2 rounded-full transition-colors ${
                            todo.starred
                              ? "text-yellow-500"
                              : "text-muted-foreground hover:text-yellow-500"
                          }`}
                        >
                          <Star
                            className="w-4 h-4"
                            fill={todo.starred ? "currentColor" : "none"}
                          />
                        </button>
                        <button
                          onClick={() => deleteTodo(todo.id)}
                          className="p-2 rounded-full text-muted-foreground hover:text-destructive transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {completedCount > 0 && (
                <div className="mt-4 pt-4 border-t border-border">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearCompleted}
                    className="w-full text-muted-foreground hover:text-destructive"
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    Clear {completedCount} completed task{completedCount > 1 ? "s" : ""}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          <p className="text-center text-sm text-muted-foreground mt-4">
            💖 You got this! One task at a time! 💖
          </p>
        </div>
      </main>
    </div>
  )
}
