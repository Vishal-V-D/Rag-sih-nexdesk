"use client"

import { useState } from "react"
import { useAppStore } from "../../store/appStore"
import { formatRelativeTime } from "../../utils/helpers"
import { Plus, Search, Edit3, Trash2, Star, Tag, Calendar, Filter, Grid, List } from "lucide-react"

export default function Notes() {
  const { notes, addNote, updateNote, deleteNote } = useAppStore()
  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState("grid") // grid or list
  const [selectedNote, setSelectedNote] = useState(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editContent, setEditContent] = useState("")

  // Mock notes if none exist
  const mockNotes = [
    {
      id: 1,
      title: "Project Ideas",
      content:
        "Brainstorming session notes:\n- AI-powered document analyzer\n- Smart file organization system\n- Voice-to-text note taking\n- Collaborative workspace features",
      tags: ["project", "brainstorming", "ai"],
      starred: true,
      createdAt: "2024-01-15T10:30:00Z",
      updatedAt: "2024-01-15T14:20:00Z",
    },
    {
      id: 2,
      title: "Meeting Notes - Q1 Planning",
      content:
        "Key discussion points:\n- Budget allocation for new features\n- Timeline for product roadmap\n- Team expansion plans\n- Technology stack decisions",
      tags: ["meeting", "planning", "q1"],
      starred: false,
      createdAt: "2024-01-14T09:15:00Z",
      updatedAt: "2024-01-14T16:45:00Z",
    },
    {
      id: 3,
      title: "Research Notes",
      content:
        "Findings from user research:\n- Users want faster search capabilities\n- Mobile app is highly requested\n- Integration with cloud storage is important\n- Privacy concerns about AI processing",
      tags: ["research", "users", "feedback"],
      starred: true,
      createdAt: "2024-01-13T11:20:00Z",
      updatedAt: "2024-01-13T15:30:00Z",
    },
  ]

  const displayNotes = notes.length > 0 ? notes : mockNotes
  const filteredNotes = displayNotes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.tags?.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  const handleCreateNote = () => {
    const newNote = {
      title: "New Note",
      content: "",
      tags: [],
      starred: false,
    }
    addNote(newNote)
    setSelectedNote({ ...newNote, id: Date.now() })
    setIsEditing(true)
    setEditContent("")
  }

  const handleEditNote = (note) => {
    setSelectedNote(note)
    setEditContent(note.content)
    setIsEditing(true)
  }

  const handleSaveNote = () => {
    if (selectedNote) {
      updateNote(selectedNote.id, {
        content: editContent,
        title: editContent.split("\n")[0] || "Untitled Note",
      })
      setIsEditing(false)
      setSelectedNote(null)
    }
  }

  const handleDeleteNote = (noteId) => {
    deleteNote(noteId)
    if (selectedNote?.id === noteId) {
      setSelectedNote(null)
      setIsEditing(false)
    }
  }

  const toggleStar = (noteId) => {
    const note = displayNotes.find((n) => n.id === noteId)
    if (note) {
      updateNote(noteId, { starred: !note.starred })
    }
  }

  return (
    <div className="h-full flex flex-col space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold gradient-text">Notes</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Capture and organize your thoughts</p>
        </div>
        <button onClick={handleCreateNote} className="gradient-button flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>New Note</span>
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="desktop-input pl-10 w-64"
            />
          </div>
          <button className="flex items-center space-x-2 px-3 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors">
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </button>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === "grid"
                ? "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400"
                : "hover:bg-gray-100 dark:hover:bg-gray-700"
            }`}
          >
            <Grid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === "list"
                ? "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400"
                : "hover:bg-gray-100 dark:hover:bg-gray-700"
            }`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Notes Grid/List */}
      <div className="flex-1 overflow-hidden">
        {filteredNotes.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center space-y-4">
              <Edit3 className="w-12 h-12 text-gray-400 mx-auto" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">No notes found</h3>
              <p className="text-gray-600 dark:text-gray-400">
                {searchQuery ? "Try adjusting your search terms" : "Create your first note to get started"}
              </p>
              {!searchQuery && (
                <button onClick={handleCreateNote} className="gradient-button">
                  Create Note
                </button>
              )}
            </div>
          </div>
        ) : (
          <div
            className={`h-full overflow-y-auto ${
              viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4" : "space-y-3"
            }`}
          >
            {filteredNotes.map((note) => (
              <div
                key={note.id}
                className={`desktop-card p-4 hover:shadow-md transition-all cursor-pointer group ${
                  viewMode === "list" ? "flex items-start space-x-4" : ""
                }`}
                onClick={() => handleEditNote(note)}
              >
                <div className={`flex-1 ${viewMode === "list" ? "" : "space-y-3"}`}>
                  <div className="flex items-start justify-between">
                    <h3 className="font-medium text-gray-900 dark:text-gray-100 line-clamp-1">{note.title}</h3>
                    <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          toggleStar(note.id)
                        }}
                        className={`p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 ${
                          note.starred ? "text-yellow-500" : "text-gray-400"
                        }`}
                      >
                        <Star className="w-4 h-4" fill={note.starred ? "currentColor" : "none"} />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          handleDeleteNote(note.id)
                        }}
                        className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-400 hover:text-red-500"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <p
                    className={`text-sm text-gray-600 dark:text-gray-400 ${viewMode === "grid" ? "line-clamp-3" : "line-clamp-2"}`}
                  >
                    {note.content}
                  </p>
                  <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-3 h-3" />
                      <span>{formatRelativeTime(note.updatedAt)}</span>
                    </div>
                    {note.tags && note.tags.length > 0 && (
                      <div className="flex items-center space-x-1">
                        <Tag className="w-3 h-3" />
                        <span>{note.tags.slice(0, 2).join(", ")}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {isEditing && selectedNote && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-4xl mx-4 h-[80vh] flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Edit Note</h2>
              <div className="flex items-center space-x-2">
                <button onClick={handleSaveNote} className="gradient-button px-4 py-2">
                  Save
                </button>
                <button
                  onClick={() => {
                    setIsEditing(false)
                    setSelectedNote(null)
                  }}
                  className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
            <div className="flex-1 p-6">
              <textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                placeholder="Start writing your note..."
                className="w-full h-full resize-none bg-transparent text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
