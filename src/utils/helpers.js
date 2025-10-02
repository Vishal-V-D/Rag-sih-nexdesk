// File type utilities
export const getFileIcon = (fileType) => {
  const icons = {
    pdf: "📄",
    docx: "📝",
    doc: "📝",
    txt: "📄",
    md: "📄",
    jpg: "🖼️",
    jpeg: "🖼️",
    png: "🖼️",
    gif: "🖼️",
    svg: "🖼️",
    mp3: "🎵",
    wav: "🎵",
    flac: "🎵",
    mp4: "🎬",
    avi: "🎬",
    mov: "🎬",
    mkv: "🎬",
    default: "📁",
  }
  return icons[fileType?.toLowerCase()] || icons.default
}

export const formatFileSize = (bytes) => {
  if (bytes === 0) return "0 Bytes"
  const k = 1024
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"]
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
}

export const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

export const formatRelativeTime = (dateString) => {
  const date = new Date(dateString)
  const now = new Date()
  const diffInSeconds = Math.floor((now - date) / 1000)

  if (diffInSeconds < 60) return "Just now"
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`
  return formatDate(dateString)
}

// Search utilities
export const highlightSearchTerm = (text, searchTerm) => {
  if (!searchTerm) return text
  const regex = new RegExp(`(${searchTerm})`, "gi")
  return text.replace(regex, "<mark>$1</mark>")
}

// Keyboard shortcuts
export const handleKeyboardShortcut = (event, shortcuts) => {
  const key = event.key.toLowerCase()
  const ctrl = event.ctrlKey || event.metaKey
  const shift = event.shiftKey
  const alt = event.altKey

  const shortcutKey = `${ctrl ? "ctrl+" : ""}${shift ? "shift+" : ""}${alt ? "alt+" : ""}${key}`

  if (shortcuts[shortcutKey]) {
    event.preventDefault()
    shortcuts[shortcutKey]()
  }
}

// Mock data generators
export const generateMockProgress = (current, total) => {
  const percentage = Math.floor((current / total) * 100)
  const remaining = total - current
  const eta = remaining > 0 ? `${Math.ceil(remaining / 10)} min` : "Complete"
  return { percentage, eta }
}

export const simulateFileProcessing = (fileName, callback) => {
  const duration = Math.random() * 2000 + 1000 // 1-3 seconds
  setTimeout(() => {
    callback({
      fileName,
      status: "completed",
      chunks: Math.floor(Math.random() * 10) + 1,
      timestamp: new Date().toISOString(),
    })
  }, duration)
}

// Theme utilities
export const getThemeColors = (theme) => {
  return {
    primary: theme === "dark" ? "#3b82f6" : "#2563eb",
    secondary: theme === "dark" ? "#64748b" : "#475569",
    background: theme === "dark" ? "#0f172a" : "#ffffff",
    surface: theme === "dark" ? "#1e293b" : "#f8fafc",
    text: theme === "dark" ? "#f1f5f9" : "#0f172a",
  }
}