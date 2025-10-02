// Sidebar.jsx
import React from "react"
import { Plus, MessageSquare, Search, ChevronLeft, BookOpen, Settings, Info } from "lucide-react"

// Mock chat history (September 2025)
const mockChatHistory = [
  { id: 1, title: "Q3 Financial Analysis", timestamp: "2025-09-28T10:35:00Z" },
  { id: 2, title: "AI Model Optimization Notes", timestamp: "2025-09-27T15:00:00Z" },
  { id: 3, title: "RAG Pipeline Improvements", timestamp: "2025-09-26T12:00:00Z" },
  { id: 4, title: "NLP Tokenization Strategies", timestamp: "2025-09-25T09:45:00Z" },
  { id: 5, title: "Code Llama Benchmark 2025", timestamp: "2025-09-24T18:30:00Z" },
  { id: 6, title: "Marketing Campaign Insights", timestamp: "2025-09-23T11:00:00Z" },
  { id: 7, title: "Vector DB Strategy Summary", timestamp: "2025-09-22T14:20:00Z" },
  { id: 8, title: "User Engagement Metrics", timestamp: "2025-09-21T16:50:00Z" },
  { id: 9, title: "Next-Gen NLP Architecture", timestamp: "2025-09-20T10:00:00Z" },
  { id: 10, title: "Server Optimization Notes", timestamp: "2025-09-19T09:15:00Z" },
]

export default function Sidebar({ isOpen, toggleSidebar, handleChatClick, handleNewChat }) {
  const formatRelativeTime = (timestamp) => {
    const now = new Date()
    const past = new Date(timestamp)
    const diffInHours = Math.floor((now - past) / (1000 * 60 * 60))
    if (diffInHours < 24) return "Today"
    if (diffInHours < 48) return "Yesterday"
    return past.toLocaleDateString("en-US", { month: "short", day: "numeric" })
  }

  const groupedHistory = mockChatHistory.reduce((acc, chat) => {
    const timeLabel = formatRelativeTime(chat.timestamp)
    if (!acc[timeLabel]) acc[timeLabel] = []
    acc[timeLabel].push(chat)
    return acc
  }, {})

  return (
    <div
      className={`fixed top-0 left-0 h-full z-50 transition-all duration-300 ease-in-out bg-white dark:bg-zinc-800 border-r border-gray-200 dark:border-zinc-700 shadow-xl ${
        isOpen ? "w-64" : "w-0 overflow-hidden"
      }`}
    >
      {isOpen && (
        <div className="flex flex-col h-full w-64">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-2.5 border-b border-gray-200 dark:border-zinc-700">
            <span className="text-lg font-semibold text-gray-900 dark:text-white">Chats</span>
            {/* Close Button inside Sidebar */}
            <button
              onClick={toggleSidebar}
              className="p-1 bg-gray-200 dark:bg-zinc-700 rounded-full text-gray-800 dark:text-white shadow-sm hover:scale-110 transition-transform"
              title="Close Sidebar"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>

          {/* Search Bar */}
          <div className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500" />
              <input
                type="text"
                placeholder="Search chats..."
                className="w-full pl-10 pr-4 py-2 rounded-md bg-gray-50 dark:bg-zinc-700 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-gray-400 dark:focus:ring-gray-500 transition-colors text-sm"
              />
            </div>
          </div>

          {/* New Chat + Options */}
          <div className="p-4 flex flex-col space-y-2">
            <button
              onClick={handleNewChat}
              className="flex items-center space-x-3 px-3 py-2 rounded-lg bg-gray-100 dark:bg-zinc-700 hover:bg-gray-200 dark:hover:bg-zinc-600 transition-colors w-full text-gray-900 dark:text-white font-semibold text-sm"
            >
              <Plus className="w-5 h-5" />
              <span>New Chat</span>
            </button>

            <button className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-zinc-600 transition-colors w-full text-gray-900 dark:text-white text-sm">
              <BookOpen className="w-5 h-5 opacity-80" />
              <span>Library</span>
            </button>
            <button className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-zinc-600 transition-colors w-full text-gray-900 dark:text-white text-sm">
              <Settings className="w-5 h-5 opacity-80" />
              <span>Settings</span>
            </button>
            <button className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-zinc-600 transition-colors w-full text-gray-900 dark:text-white text-sm">
              <Info className="w-5 h-5 opacity-80" />
              <span>About</span>
            </button>
          </div>

          {/* Chat History */}
<div className="flex-1 p-4 overflow-y-auto space-y-4
                scrollbar-thin
                scrollbar-thumb-gray-500 dark:scrollbar-thumb-zinc-600
                scrollbar-track-transparent">
  {/* Chat history content */}


            {Object.keys(groupedHistory).map((groupLabel) => (
              <div key={groupLabel}>
                <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase mb-2">
                  {groupLabel}
                </p>
                <div className="space-y-1">
                  {groupedHistory[groupLabel].map((chat) => (
                    <button
                      key={chat.id}
                      onClick={() => handleChatClick(chat.title, toggleSidebar)}
                      className="w-full flex items-center space-x-2 p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-700 cursor-pointer transition-colors group text-sm"
                    >
                      <MessageSquare className="w-4 h-4 opacity-70 group-hover:opacity-100" />
                      <span className="truncate flex-1 group-hover:text-gray-900 dark:group-hover:text-white">
                        {chat.title}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
