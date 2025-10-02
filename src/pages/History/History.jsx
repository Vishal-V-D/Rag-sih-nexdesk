"use client"

import { useState } from "react"
import { useAppStore } from "../../store/appStore"
import { formatRelativeTime } from "../../utils/helpers"
import { HistoryIcon, Search, Calendar, Activity, FileText, Upload, Eye, Trash2, ChevronDown } from "lucide-react"

export default function History() {
  const { history } = useAppStore()
  const [searchQuery, setSearchQuery] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [timeRange, setTimeRange] = useState("all")
  const [showTypeDropdown, setShowTypeDropdown] = useState(false)
  const [showTimeDropdown, setShowTimeDropdown] = useState(false)

  // Mock history data
  const mockHistory = [
    {
      id: 1,
      type: "search",
      action: "Searched for 'project files'",
      details: "Found 23 results in 0.3 seconds",
      timestamp: "2024-01-15T14:30:00Z",
      metadata: { query: "project files", results: 23, duration: "0.3s" },
    },
    {
      id: 2,
      type: "upload",
      action: "Uploaded file 'presentation.pptx'",
      details: "File successfully indexed and processed",
      timestamp: "2024-01-15T13:45:00Z",
      metadata: { fileName: "presentation.pptx", size: "2.4 MB", status: "completed" },
    },
    {
      id: 3,
      type: "view",
      action: "Viewed document 'Meeting Notes.docx'",
      details: "Opened in document viewer",
      timestamp: "2024-01-15T12:20:00Z",
      metadata: { fileName: "Meeting Notes.docx", viewDuration: "5 minutes" },
    },
    {
      id: 4,
      type: "index",
      action: "Indexed 15 new files",
      details: "Batch indexing completed successfully",
      timestamp: "2024-01-15T11:00:00Z",
      metadata: { fileCount: 15, duration: "2 minutes", status: "completed" },
    },
    {
      id: 5,
      type: "search",
      action: "Searched for 'meeting agenda'",
      details: "Found 8 results in 0.2 seconds",
      timestamp: "2024-01-15T10:15:00Z",
      metadata: { query: "meeting agenda", results: 8, duration: "0.2s" },
    },
    {
      id: 6,
      type: "upload",
      action: "Uploaded file 'budget-report.pdf'",
      details: "File successfully indexed and processed",
      timestamp: "2024-01-14T16:30:00Z",
      metadata: { fileName: "budget-report.pdf", size: "1.8 MB", status: "completed" },
    },
    {
      id: 7,
      type: "view",
      action: "Viewed image 'dashboard-screenshot.png'",
      details: "Opened in image viewer",
      timestamp: "2024-01-14T15:45:00Z",
      metadata: { fileName: "dashboard-screenshot.png", viewDuration: "2 minutes" },
    },
    {
      id: 8,
      type: "index",
      action: "Indexed 8 new files",
      details: "Batch indexing completed successfully",
      timestamp: "2024-01-14T14:20:00Z",
      metadata: { fileCount: 8, duration: "1 minute", status: "completed" },
    },
  ]

  const displayHistory = history.length > 0 ? history : mockHistory
  const filteredHistory = displayHistory.filter((item) => {
    const itemAction = item.action?.toLowerCase() || '';
    const itemDetails = item.details?.toLowerCase() || '';
    const searchLower = searchQuery.toLowerCase();

    const matchesSearch = itemAction.includes(searchLower) || itemDetails.includes(searchLower);
    const matchesType = filterType === "all" || item.type === filterType;
    const matchesTime = timeRange === "all" || isWithinTimeRange(item.timestamp, timeRange);

    return matchesSearch && matchesType && matchesTime
  })

  const isWithinTimeRange = (timestamp, range) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = (now - date) / (1000 * 60 * 60)

    switch (range) {
      case "1h":
        return diffInHours <= 1
      case "24h":
        return diffInHours <= 24
      case "7d":
        return diffInHours <= 24 * 7
      case "30d":
        return diffInHours <= 24 * 30
      default:
        return true
    }
  }

  const getActionIcon = (type) => {
    switch (type) {
      case "search":
        return <Search className="w-4 h-4 text-blue-500" />
      case "upload":
        return <Upload className="w-4 h-4 text-green-500" />
      case "view":
        return <Eye className="w-4 h-4 text-purple-500" />
      case "index":
        return <Activity className="w-4 h-4 text-indigo-500" />
      default:
        return <FileText className="w-4 h-4 text-gray-500" />
    }
  }

  const getActionColor = (type) => {
    switch (type) {
      case "search":
        return "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
      case "upload":
        return "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
      case "view":
        return "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400"
      case "index":
        return "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400"
      default:
        return "bg-gray-100 dark:bg-neutral-900 text-gray-700 dark:text-gray-400"
    }
  }

  const activityTypes = [
    { value: "all", label: "All Activities" },
    { value: "search", label: "Searches" },
    { value: "upload", label: "Uploads" },
    { value: "view", label: "Views" },
    { value: "index", label: "Indexing" },
  ]

  const timeRanges = [
    { value: "all", label: "All Time" },
    { value: "1h", label: "Last Hour" },
    { value: "24h", label: "Last 24 Hours" },
    { value: "7d", label: "Last 7 Days" },
    { value: "30d", label: "Last 30 Days" },
  ]

  const stats = {
    total: filteredHistory.length,
    searches: filteredHistory.filter((item) => item.type === "search").length,
    uploads: filteredHistory.filter((item) => item.type === "upload").length,
    views: filteredHistory.filter((item) => item.type === "view").length,
  }

  const selectedTypeLabel = activityTypes.find(t => t.value === filterType)?.label || "All Activities"
  const selectedTimeLabel = timeRanges.find(t => t.value === timeRange)?.label || "All Time"

  return (
    <div className="h-full flex flex-col space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-stone-50">Activity History</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Track all your workspace activities</p>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors text-sm font-medium text-gray-700 dark:text-gray-300">
          <Trash2 className="w-4 h-4" />
          <span>Clear History</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Activities</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stats.total}</p>
            </div>
            <HistoryIcon className="w-8 h-8 text-indigo-500" />
          </div>
        </div>
        <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Searches</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stats.searches}</p>
            </div>
            <Search className="w-8 h-8 text-blue-500" />
          </div>
        </div>
        <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Uploads</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stats.uploads}</p>
            </div>
            <Upload className="w-8 h-8 text-green-500" />
          </div>
        </div>
        <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Views</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stats.views}</p>
            </div>
            <Eye className="w-8 h-8 text-purple-500" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="relative z-10">
        <div className="flex items-center space-x-4 bg-white dark:bg-zinc-800 p-4 rounded-2xl shadow-lg border border-gray-200 dark:border-zinc-700">
          <div className="relative flex-1">
            <Search className="w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search activities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-50 dark:bg-neutral-900 text-gray-900 dark:text-stone-50 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-300 dark:focus:ring-zinc-600 transition-all"
            />
          </div>
          
          <div className="relative">
            <button
              onClick={() => setShowTypeDropdown(!showTypeDropdown)}
              className="flex items-center space-x-2 px-4 py-3 text-sm bg-gray-50 dark:bg-neutral-900 rounded-xl hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors duration-200 text-gray-900 dark:text-stone-50"
            >
              <span>{selectedTypeLabel}</span>
              <ChevronDown className="w-4 h-4 opacity-60" />
            </button>
            {showTypeDropdown && (
              <div className="absolute top-full mt-2 w-48 bg-white dark:bg-neutral-800 rounded-lg shadow-xl border border-gray-200 dark:border-zinc-700 max-h-40 overflow-y-auto z-50">
                {activityTypes.map((type) => (
                  <button
                    key={type.value}
                    onClick={() => {
                      setFilterType(type.value)
                      setShowTypeDropdown(false)
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-900"
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            )}
          </div>
          
          <div className="relative">
            <button
              onClick={() => setShowTimeDropdown(!showTimeDropdown)}
              className="flex items-center space-x-2 px-4 py-3 text-sm bg-gray-50 dark:bg-neutral-900 rounded-xl hover:bg-gray-100 dark:hover:bg-zinc-900 transition-colors duration-200 text-gray-900 dark:text-stone-50"
            >
              <span>{selectedTimeLabel}</span>
              <ChevronDown className="w-4 h-4 opacity-60" />
            </button>
            {showTimeDropdown && (
              <div className="absolute top-full mt-2 w-48 bg-white dark:bg-neutral-800 rounded-lg shadow-xl border border-gray-200 dark:border-zinc-700 max-h-40 overflow-y-auto z-50">
                {timeRanges.map((range) => (
                  <button
                    key={range.value}
                    onClick={() => {
                      setTimeRange(range.value)
                      setShowTimeDropdown(false)
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-900"
                  >
                    {range.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* History Timeline */}
      <div className="flex-1 overflow-hidden">
        {filteredHistory.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center space-y-4">
              <HistoryIcon className="w-16 h-16 text-gray-400 mx-auto" />
              <h3 className="text-xl font-medium text-gray-900 dark:text-gray-100">No activities found</h3>
              <p className="text-gray-600 dark:text-gray-400">
                {searchQuery ? "Try adjusting your search terms or filters" : "Your activity history will appear here"}
              </p>
            </div>
          </div>
        ) : (
          <div className="h-full overflow-y-auto space-y-4">
            {filteredHistory.map((item) => (
              <div key={item.id} className="bg-white dark:bg-zinc-800 rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-200">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-gray-100 dark:bg-neutral-900 rounded-lg flex items-center justify-center shrink-0">
                    {getActionIcon(item.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium uppercase ${getActionColor(item.type)}`}>
                        {item.type}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {formatRelativeTime(item.timestamp)}
                      </span>
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-lg mb-1">{item.action}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{item.details}</p>
                    {item.metadata && (
                      <div className="flex flex-wrap gap-2 text-xs text-gray-500 dark:text-gray-400">
                        {Object.entries(item.metadata).map(([key, value]) => (
                          <span key={key} className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                            {key}: {value}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="shrink-0 flex items-center space-x-1 ml-4">
                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                      <Calendar className="w-4 h-4 text-gray-400" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}