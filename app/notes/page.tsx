"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Navigation } from "@/components/navigation"
import { FloatingEmojis } from "@/components/floating-emojis"
import { Plus, Trash2, Search, ArrowLeft, Save } from "lucide-react"

interface Note {
  id: number
  title: string
  content: string
  color: string
  createdAt: Date
  updatedAt: Date
}

const noteColors = [
  { id: "pink", class: "from-pink-200 to-rose-200", border: "border-pink-300" },
  { id: "yellow", class: "from-yellow-100 to-amber-100", border: "border-yellow-300" },
  { id: "blue", class: "from-blue-100 to-cyan-100", border: "border-blue-300" },
  { id: "green", class: "from-green-100 to-emerald-100", border: "border-green-300" },
  { id: "purple", class: "from-purple-100 to-fuchsia-100", border: "border-purple-300" },
]

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedNote, setSelectedNote] = useState<Note | null>(null)
  const [editTitle, setEditTitle] = useState("")
  const [editContent, setEditContent] = useState("")
  const [editColor, setEditColor] = useState("pink")

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("kitty-notes")
    if (saved) {
      setNotes(JSON.parse(saved))
    }
  }, [])

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("kitty-notes", JSON.stringify(notes))
  }, [notes])

  const createNote = () => {
    const newNote: Note = {
      id: Date.now(),
      title: "New Note ✨",
      content: "",
      color: "pink",
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    setNotes((prev) => [newNote, ...prev])
    openNote(newNote)
  }

  const openNote = (note: Note) => {
    setSelectedNote(note)
    setEditTitle(note.title)
    setEditContent(note.content)
    setEditColor(note.color)
  }

  const saveNote = () => {
    if (!selectedNote) return
    setNotes((prev) =>
      prev.map((note) =>
        note.id === selectedNote.id
          ? {
              ...note,
              title: editTitle || "Untitled",
              content: editContent,
              color: editColor,
              updatedAt: new Date(),
            }
          : note
      )
    )
    setSelectedNote(null)
  }

  const deleteNote = (id: number) => {
    setNotes((prev) => prev.filter((note) => note.id !== id))
    if (selectedNote?.id === id) {
      setSelectedNote(null)
    }
  }

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getColorClass = (colorId: string) => {
    return noteColors.find((c) => c.id === colorId)?.class || noteColors[0].class
  }

  const getBorderClass = (colorId: string) => {
    return noteColors.find((c) => c.id === colorId)?.border || noteColors[0].border
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    })
  }

  return (
    <div className="min-h-screen kawaii-gradient sparkle-bg">
      <FloatingEmojis />
      <Navigation />

      <main className="pt-4 pb-24 md:pt-28 md:pb-8 px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-black text-center text-primary mb-6">
            📝 Notes 📝
          </h1>

          {selectedNote ? (
            // Note Editor View
            <Card className="border-4 border-primary/30">
              <CardContent className="p-4 md:p-6">
                <div className="flex items-center justify-between mb-4">
                  <Button
                    variant="ghost"
                    onClick={() => {
                      saveNote()
                    }}
                    className="rounded-full"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Button>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      onClick={() => deleteNote(selectedNote.id)}
                      className="text-destructive hover:text-destructive rounded-full"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                    <Button onClick={saveNote} className="rounded-full">
                      <Save className="w-4 h-4 mr-2" />
                      Save
                    </Button>
                  </div>
                </div>

                {/* Color Picker */}
                <div className="flex gap-2 mb-4 justify-center">
                  {noteColors.map((color) => (
                    <button
                      key={color.id}
                      onClick={() => setEditColor(color.id)}
                      className={`
                        w-8 h-8 rounded-full bg-gradient-to-br ${color.class}
                        border-4 transition-transform
                        ${editColor === color.id ? "scale-110 border-primary" : "border-transparent hover:scale-105"}
                      `}
                    />
                  ))}
                </div>

                {/* Editor */}
                <div className={`bg-gradient-to-br ${getColorClass(editColor)} rounded-2xl p-4 border-4 ${getBorderClass(editColor)}`}>
                  <Input
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    placeholder="Note title..."
                    className="bg-transparent border-none text-xl font-black placeholder:text-foreground/40 focus-visible:ring-0 mb-2"
                  />
                  <Textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    placeholder="Write your thoughts here... 💭"
                    className="bg-transparent border-none min-h-[300px] resize-none placeholder:text-foreground/40 focus-visible:ring-0"
                  />
                </div>
              </CardContent>
            </Card>
          ) : (
            // Notes List View
            <>
              {/* Search & Create */}
              <Card className="border-4 border-primary/30 mb-6">
                <CardContent className="p-4">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search notes... 🔍"
                        className="pl-10 rounded-full border-2 border-primary/20 focus:border-primary"
                      />
                    </div>
                    <Button onClick={createNote} className="rounded-full shrink-0">
                      <Plus className="w-5 h-5 mr-1" />
                      New
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Notes Grid */}
              {filteredNotes.length === 0 ? (
                <Card className="border-4 border-primary/30">
                  <CardContent className="p-8 text-center">
                    <span className="text-6xl block mb-4">📝</span>
                    <p className="text-muted-foreground mb-4">
                      {searchQuery
                        ? "No notes found!"
                        : "No notes yet! Create your first one!"}
                    </p>
                    {!searchQuery && (
                      <Button onClick={createNote} className="rounded-full">
                        <Plus className="w-4 h-4 mr-2" />
                        Create Note
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredNotes.map((note) => (
                    <Card
                      key={note.id}
                      className={`
                        cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-lg
                        border-4 ${getBorderClass(note.color)} overflow-hidden
                      `}
                      onClick={() => openNote(note)}
                    >
                      <CardContent className={`p-0`}>
                        <div className={`bg-gradient-to-br ${getColorClass(note.color)} p-4 min-h-[160px]`}>
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="font-black text-lg line-clamp-1 flex-1">
                              {note.title}
                            </h3>
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                deleteNote(note.id)
                              }}
                              className="p-1.5 rounded-full hover:bg-card/50 text-muted-foreground hover:text-destructive transition-colors ml-2 shrink-0"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-sm text-foreground/70 line-clamp-3 mb-4">
                            {note.content || "No content yet..."}
                          </p>
                          <p className="text-xs text-foreground/50">
                            {formatDate(note.updatedAt)}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </>
          )}

          <p className="text-center text-sm text-muted-foreground mt-6">
            💖 Capture your thoughts beautifully! 💖
          </p>
        </div>
      </main>
    </div>
  )
}
