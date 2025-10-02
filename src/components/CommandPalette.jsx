"use client"

import { useState, useEffect, useRef } from "react"
import { useNavigate } from "react-router-dom"
import { useAppStore } from "../store/appStore"
import { Command, X, ArrowRight } from "lucide-react"

const COMMANDS = [
  { id: "home", label: "Go to Home", action: "navigate", path: "/" },
  { id: "dashboard", label: "Go to Dashboard", action: "navigate", path: "/dashboard" },
  { id: "notes", label: "Go to Notes", action: "navigate", path: "/notes" },
  { id: "media", label: "Go to Media", action: "navigate", path: "/media" },
  { id: "tasks", label: "Go to Tasks", action: "navigate", path: "/tasks" },
  { id: "history", label: "Go to History", action: "navigate", path: "/history" },
  { id: "viewer", label: "Go to Viewer", action: "navigate", path: "/viewer" },
  { id: "summaries", label: "Go to Summaries", action: "navigate", path: "/summaries" },
  { id: "settings", label: "Go to Settings", action: "navigate", path: "/settings" },
  { id: "command-line", label: "Go to Command Line", action: "navigate", path: "/command-line" },
  { id: "toggle-theme", label: "Toggle Theme", action: "theme" },
  { id: "search", label: "Search Files", action: "modal", modal: "search" },
  { id: "upload", label: "Upload Files", action: "modal", modal: "upload" },
  { id: "new-note", label: "Create New Note", action: "create", type: "note" },
  { id: "new-task", label: "Create New Task", action: "create", type: "task" },
]

export default function CommandPalette() {
  const navigate = useNavigate()
  const { closeModal, toggleTheme, openModal, addNote, addTask } = useAppStore()
  const [query, setQuery] = useState("")
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef(null)

  const filteredCommands = COMMANDS.filter((command) => command.label.toLowerCase().includes(query.toLowerCase()))

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  const handleKeyDown = (e) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault()
        setSelectedIndex((prev) => (prev + 1) % filteredCommands.length)
        break
      case "ArrowUp":
        e.preventDefault()
        setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length)
        break
      case "Enter":
        e.preventDefault()
        if (filteredCommands[selectedIndex]) {
          executeCommand(filteredCommands[selectedIndex])
        }
        break
      case "Escape":
        closeModal()
        break
    }
  }

  const executeCommand = (command) => {
    switch (command.action) {
      case "navigate":
        navigate(command.path)
        break
      case "theme":
        toggleTheme()
        break
      case "modal":
        openModal(command.modal)
        return // Don't close the modal, let the new modal handle it
      case "create":
        if (command.type === "note") {
          addNote({ title: "New Note", content: "" })
          navigate("/notes")
        } else if (command.type === "task") {
          addTask({ title: "New Task", description: "" })
          navigate("/tasks")
        }
        break
    }
    closeModal()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-start justify-center pt-20 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-lg mx-4 max-h-[60vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center p-4 border-b border-gray-200 dark:border-gray-700">
          <Command className="w-5 h-5 text-gray-400 mr-3" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none"
          />
          <button onClick={closeModal} className="ml-3 p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
            <X className="w-4 h-4 text-gray-400" />
          </button>
        </div>

        {/* Commands */}
        <div className="flex-1 overflow-y-auto p-2">
          {filteredCommands.length > 0 ? (
            <div className="space-y-1">
              {filteredCommands.map((command, index) => (
                <button
                  key={command.id}
                  onClick={() => executeCommand(command)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-colors ${
                    index === selectedIndex
                      ? "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400"
                      : "hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100"
                  }`}
                >
                  <span className="text-sm">{command.label}</span>
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                </button>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center">
              <p className="text-gray-600 dark:text-gray-400">No commands found</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-gray-200 dark:border-gray-700 text-xs text-gray-500 dark:text-gray-400 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span>↑↓ Navigate</span>
            <span>↵ Execute</span>
            <span>Esc Close</span>
          </div>
          <div>{filteredCommands.length} commands</div>
        </div>
      </div>
    </div>
  )
}
