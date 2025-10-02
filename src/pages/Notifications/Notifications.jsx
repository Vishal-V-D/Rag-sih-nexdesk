"use client"

import { useState } from "react"
import { Bell, Check, X, Clock, Upload, Sparkles, AlertCircle, CheckCircle, Info, Settings, Filter } from "lucide-react"

export default function Notifications() {
  const [notifications, setNotifications] = useState(mockNotifications)
  const [filter, setFilter] = useState("all")

  const markAsRead = (id) => {
    setNotifications((prev) => prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif)))
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, read: true })))
  }

  const deleteNotification = (id) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id))
  }

  const filteredNotifications = notifications.filter((notif) => {
    if (filter === "unread") return !notif.read
    if (filter === "read") return notif.read
    return true
  })

  const getIcon = (type) => {
    switch (type) {
      case "success":
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case "warning":
        return <AlertCircle className="w-5 h-5 text-yellow-500" />
      case "error":
        return <X className="w-5 h-5 text-red-500" />
      case "info":
        return <Info className="w-5 h-5 text-gray-500 dark:text-gray-400" />
      case "upload":
        return <Upload className="w-5 h-5 text-gray-600 dark:text-gray-400" />
      case "summary":
        return <Sparkles className="w-5 h-5 text-gray-600 dark:text-gray-400" />
      default:
        return <Bell className="w-5 h-5 text-gray-500 dark:text-gray-400" />
    }
  }

  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <div className="space-y-6 min-h-screen bg-white dark:bg-neutral-800">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-stone-50">Notifications</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            {unreadCount > 0 ? `${unreadCount} unread notifications` : "All caught up!"}
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={markAllAsRead}
            className="bg-gray-100 dark:bg-neutral-900 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-xl hover:bg-gray-200 dark:hover:bg-neutral-800 transition-colors flex items-center space-x-2"
          >
            <Check className="w-4 h-4" />
            <span>Mark All Read</span>
          </button>
          <button className="bg-gray-900 dark:bg-stone-50 text-white dark:text-gray-900 px-4 py-2 rounded-xl hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors flex items-center space-x-2">
            <Settings className="w-4 h-4" />
            <span>Settings</span>
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-lg">
        <div className="p-6 border-b border-gray-100 dark:border-zinc-700">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-stone-50">Recent Activity</h2>
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-gray-500 dark:text-gray-400" />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="bg-gray-50 dark:bg-neutral-900 text-gray-900 dark:text-stone-50 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-400"
              >
                <option value="all">All</option>
                <option value="unread">Unread</option>
                <option value="read">Read</option>
              </select>
            </div>
          </div>
        </div>

        <div className="divide-y divide-gray-100 dark:divide-zinc-700">
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-6 hover:bg-gray-50 dark:hover:bg-neutral-900 transition-colors ${
                  !notification.read ? "bg-gray-50/50 dark:bg-neutral-900/50" : ""
                }`}
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 mt-1">{getIcon(notification.type)}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3
                          className={`text-sm font-medium ${
                            !notification.read ? "text-gray-900 dark:text-stone-50" : "text-gray-700 dark:text-gray-300"
                          }`}
                        >
                          {notification.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 leading-relaxed">
                          {notification.message}
                        </p>
                        <div className="flex items-center space-x-4 mt-3 text-xs text-gray-500 dark:text-gray-400">
                          <span className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{notification.timestamp}</span>
                          </span>
                          {notification.category && (
                            <span className="bg-gray-100 dark:bg-neutral-900 px-2 py-1 rounded-full">
                              {notification.category}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        {!notification.read && (
                          <button
                            onClick={() => markAsRead(notification.id)}
                            className="p-1 hover:bg-gray-200 dark:hover:bg-neutral-800 rounded-full transition-colors"
                            title="Mark as read"
                          >
                            <Check className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                          </button>
                        )}
                        <button
                          onClick={() => deleteNotification(notification.id)}
                          className="p-1 hover:bg-red-100 dark:hover:bg-red-500/10 rounded-full transition-colors"
                          title="Delete notification"
                        >
                          <X className="w-4 h-4 text-gray-500 hover:text-red-500" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="p-12 text-center">
              <Bell className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-stone-50 mb-2">No notifications</h3>
              <p className="text-gray-500 dark:text-gray-400">
                {filter === "unread"
                  ? "No unread notifications"
                  : filter === "read"
                    ? "No read notifications"
                    : "You're all caught up!"}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const mockNotifications = [
  {
    id: 1,
    type: "success",
    title: "Document Processing Complete",
    message:
      "Successfully processed and indexed 'Q4_Financial_Report.pdf'. The document is now searchable and ready for analysis.",
    timestamp: "2 minutes ago",
    category: "Processing",
    read: false,
  },
  {
    id: 2,
    type: "summary",
    title: "AI Summary Generated",
    message:
      "New summary created for 'Market Research Analysis'. The summary includes key insights and actionable recommendations.",
    timestamp: "15 minutes ago",
    category: "AI Summary",
    read: false,
  },
  {
    id: 3,
    type: "upload",
    title: "Files Uploaded",
    message: "3 new files have been uploaded to your document library: presentation.pptx, notes.docx, and data.xlsx",
    timestamp: "1 hour ago",
    category: "Upload",
    read: false,
  },
  {
    id: 4,
    type: "warning",
    title: "Storage Limit Warning",
    message: "You're approaching your storage limit (85% used). Consider upgrading your plan or removing unused files.",
    timestamp: "2 hours ago",
    category: "System",
    read: true,
  },
  {
    id: 5,
    type: "info",
    title: "Weekly Summary Available",
    message: "Your weekly activity summary is ready. You processed 23 documents and generated 8 summaries this week.",
    timestamp: "1 day ago",
    category: "Summary",
    read: true,
  },
  {
    id: 6,
    type: "success",
    title: "Search Index Updated",
    message:
      "Vector database has been updated with new embeddings. Search performance and accuracy have been improved.",
    timestamp: "2 days ago",
    category: "System",
    read: true,
  },
  {
    id: 7,
    type: "error",
    title: "Processing Failed",
    message: "Failed to process 'corrupted_file.pdf'. The file may be damaged or in an unsupported format.",
    timestamp: "3 days ago",
    category: "Error",
    read: true,
  },
]
