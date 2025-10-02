"use client"

import { useState, useRef, useEffect } from "react"
import { useAppStore } from "../../store/appStore"

const CommandLine = () => {
  const [input, setInput] = useState("")
  const [isExecuting, setIsExecuting] = useState(false)
  const terminalRef = useRef(null)
  const inputRef = useRef(null)

  const { commandHistory, addCommandToHistory, clearCommandHistory, files, notes, tasks, media } = useAppStore()

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [commandHistory])

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [])

  const executeCommand = async (command) => {
    const args = command.trim().split(" ")
    const cmd = args[0].toLowerCase()
    const params = args.slice(1)

    setIsExecuting(true)

    // Simulate command execution delay
    await new Promise((resolve) => setTimeout(resolve, 200))

    let output = ""
    let type = "output"

    switch (cmd) {
      case "help":
        output = `Available commands:
  help                 - Show this help message
  clear               - Clear terminal history
  ls                  - List files and directories
  pwd                 - Show current directory
  whoami              - Show current user
  date                - Show current date and time
  echo <text>         - Echo text to terminal
  find <query>        - Search files and notes
  stats               - Show application statistics
  theme <light|dark>  - Change application theme
  notes               - List all notes
  tasks               - List all tasks
  media               - List media files
  version             - Show application version
  exit                - Close terminal`
        break

      case "clear":
        clearCommandHistory()
        setIsExecuting(false)
        return

      case "ls":
        const fileList = files.map((f) => f.name).join("  ")
        output = fileList || "No files found"
        break

      case "pwd":
        output = "/home/user/desktop-app"
        break

      case "whoami":
        output = "desktop-app-user"
        break

      case "date":
        output = new Date().toString()
        break

      case "echo":
        output = params.join(" ") || ""
        break

      case "find":
        const query = params.join(" ").toLowerCase()
        if (!query) {
          output = "Usage: find <search query>"
          type = "error"
        } else {
          const foundFiles = files.filter(
            (f) => f.name.toLowerCase().includes(query) || f.content?.toLowerCase().includes(query),
          )
          const foundNotes = notes.filter(
            (n) => n.title.toLowerCase().includes(query) || n.content.toLowerCase().includes(query),
          )

          const results = [...foundFiles.map((f) => `File: ${f.name}`), ...foundNotes.map((n) => `Note: ${n.title}`)]

          output = results.length > 0 ? results.join("\n") : "No results found"
        }
        break

      case "stats":
        output = `Application Statistics:
  Files: ${files.length}
  Notes: ${notes.length}
  Tasks: ${tasks.length}
  Media: ${media.length}
  Commands executed: ${commandHistory.length + 1}`
        break

      case "theme":
        const theme = params[0]
        if (theme === "light" || theme === "dark") {
          useAppStore.getState().setTheme(theme)
          output = `Theme changed to ${theme}`
        } else {
          output = "Usage: theme <light|dark>"
          type = "error"
        }
        break

      case "notes":
        output = notes.length > 0 ? notes.map((n, i) => `${i + 1}. ${n.title}`).join("\n") : "No notes found"
        break

      case "tasks":
        output =
          tasks.length > 0
            ? tasks.map((t, i) => `${i + 1}. [${t.completed ? "✓" : " "}] ${t.title}`).join("\n")
            : "No tasks found"
        break

      case "media":
        output =
          media.length > 0 ? media.map((m, i) => `${i + 1}. ${m.name} (${m.type})`).join("\n") : "No media files found"
        break

      case "version":
        output = "Desktop App v1.0.0"
        break

      case "exit":
        output = "Terminal session ended. Use Ctrl+` to reopen."
        break

      case "":
        setIsExecuting(false)
        return

      default:
        output = `Command not found: ${cmd}. Type 'help' for available commands.`
        type = "error"
        break
    }

    addCommandToHistory({
      command,
      output,
      type,
      timestamp: new Date().toISOString(),
    })

    setIsExecuting(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (input.trim() && !isExecuting) {
      executeCommand(input)
      setInput("")
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault()
      const lastCommand = commandHistory[commandHistory.length - 1]
      if (lastCommand) {
        setInput(lastCommand.command)
      }
    }
  }

  return (
    <div className="h-full flex flex-col bg-gray-900 text-green-400 font-mono">
      {/* Terminal Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="ml-4 text-gray-300">Terminal</span>
        </div>
        <button
          onClick={clearCommandHistory}
          className="px-3 py-1 text-xs bg-gray-700 hover:bg-gray-600 rounded transition-colors"
        >
          Clear
        </button>
      </div>

      {/* Terminal Content */}
      <div ref={terminalRef} className="flex-1 p-4 overflow-y-auto custom-scrollbar">
        {/* Welcome Message */}
        {commandHistory.length === 0 && (
          <div className="mb-4 text-gray-400">
            <p>Welcome to Desktop App Terminal v1.0.0</p>
            <p>Type 'help' for available commands.</p>
            <br />
          </div>
        )}

        {/* Command History */}
        {commandHistory.map((entry, index) => (
          <div key={index} className="mb-2">
            <div className="flex items-center">
              <span className="text-blue-400">user@desktop-app:~$</span>
              <span className="ml-2">{entry.command}</span>
            </div>
            {entry.output && (
              <div className={`mt-1 whitespace-pre-line ${entry.type === "error" ? "text-red-400" : "text-gray-300"}`}>
                {entry.output}
              </div>
            )}
          </div>
        ))}

        {/* Current Input Line */}
        <form onSubmit={handleSubmit} className="flex items-center">
          <span className="text-blue-400">user@desktop-app:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="ml-2 flex-1 bg-transparent outline-none text-green-400"
            placeholder={isExecuting ? "Executing..." : "Enter command..."}
            disabled={isExecuting}
          />
          {isExecuting && (
            <div className="ml-2 animate-spin w-4 h-4 border-2 border-green-400 border-t-transparent rounded-full"></div>
          )}
        </form>
      </div>

      {/* Terminal Footer */}
      <div className="p-2 border-t border-gray-700 text-xs text-gray-500">
        <div className="flex justify-between">
          <span>Press ↑ for command history</span>
          <span>Ctrl+` to toggle terminal</span>
        </div>
      </div>
    </div>
  )
}

export default CommandLine
