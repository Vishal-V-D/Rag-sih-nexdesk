"use client"

import { useNavigate, useLocation } from "react-router-dom"
import { useAppStore } from "../store/appStore"
import { useState } from "react"
import {
  Monitor,
  Search,
  User,
  Sun,
  Moon,
  Home,
  BarChart3,
  ImageIcon,
  CheckSquare,
  History,
  Eye,
  FileText,
  Settings,
  Terminal,
  Minimize2,
  Square,
  X,
  Bell,
  ChevronDown
} from "lucide-react"

const NAVIGATION_TABS = [
  { id: "home", label: "Home", path: "/", icon: Home },
  { id: "dashboard", label: "Dashboard", path: "/dashboard", icon: BarChart3 },
  { id: "summaries", label: "AI Summaries", path: "/summaries", icon: FileText },
  { id: "media", label: "Media", path: "/media", icon: ImageIcon },
  { id: "tasks", label: "Tasks", path: "/tasks", icon: CheckSquare },
  { id: "history", label: "History", path: "/history", icon: History },
  { id: "viewer", label: "Viewer", path: "/viewer", icon: Eye },
  { id: "settings", label: "Settings", path: "/settings", icon: Settings },
  { id: "command-line", label: "Command Line", path: "/command-line", icon: Terminal },
]

export default function TopNavigation() {
  const navigate = useNavigate()
  const location = useLocation()
  const { theme, toggleTheme, openModal } = useAppStore()
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [showMoreTabs, setShowMoreTabs] = useState(false)

  const currentPath = location.pathname
  const activeTab = NAVIGATION_TABS.find((tab) => tab.path === currentPath)?.id || "home"

  const handleTabClick = (tab) => {
    navigate(tab.path)
  }

  const handleProfileNavigation = (path) => {
    navigate(path)
    setShowProfile(false)
  }

  const handleNotificationNavigation = () => {
    navigate("/notifications")
    setShowNotifications(false)
  }

  return (
    <nav className="bg-white dark:bg-neutral-800 border-b border-gray-200 dark:border-zinc-700 px-4 flex items-center justify-between h-12 relative z-50 shadow-sm">
      {/* Left: Mac-style Controls */}
      <div className="flex items-center space-x-2">
        <div className="w-2.5 h-2.5 bg-red-500 rounded-full"></div>
        <div className="w-2.5 h-2.5 bg-yellow-400 rounded-full"></div>
        <div className="w-2.5 h-2.5 bg-green-500 rounded-full"></div>
      </div>

      {/* Middle: Navigation Tabs */}
      <div className="flex items-center space-x-0.5 bg-gray-100 dark:bg-neutral-900 rounded-xl p-1">
        {NAVIGATION_TABS.slice(0, 5).map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab)}
              className={`flex items-center space-x-1 px-4 py-2 rounded-xl text-xs font-medium transition-all duration-200 ${
                isActive
                  ? "bg-white dark:bg-zinc-800 text-gray-900 dark:text-stone-50 shadow-sm"
                  : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-stone-50 hover:bg-gray-200 dark:hover:bg-zinc-700"
              }`}
              title={tab.label}
            >
              <Icon className="w-3.5 h-3.5" />
              <span className="hidden md:inline">{tab.label}</span>
            </button>
          )
        })}
        {/* More button for additional tabs */}
        <div className="relative group">
          <button className="flex items-center space-x-1 px-2.5 py-1 rounded-md text-xs font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-stone-50 hover:bg-gray-50 dark:hover:bg-zinc-900 transition-all duration-200">
            <Settings className="w-3 h-3" />
            <span className="hidden xl:inline">More</span>
          </button>
          {/* Dropdown for additional tabs */}
          <div className="absolute top-full right-0 mt-1 w-44 bg-white dark:bg-neutral-800 rounded-xl shadow-xl border border-gray-200 dark:border-zinc-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
            <div className="p-1">
              {NAVIGATION_TABS.slice(5).map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleTabClick(tab)}
                    className="w-full flex items-center space-x-2 px-2.5 py-2 text-xs text-gray-700 dark:text-stone-50 hover:bg-gray-100 dark:hover:bg-zinc-900 rounded-lg transition-colors"
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Right: Desktop App Controls */}
      <div className="flex items-center space-x-2">
        {/* Search */}
        <button
          onClick={() => openModal("search")}
          className="flex items-center space-x-1 px-3 py-1.5 text-xs text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-xl transition-colors"
          title="Search (Ctrl+K)"
        >
          <Search className="w-3.5 h-3.5" />
          <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-xs bg-gray-200 dark:bg-zinc-900 rounded-md">⌘K</kbd>
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-xl transition-colors relative"
            title="Notifications"
          >
            <Bell className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-ping-slow"></span>
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute top-full right-0 mt-2 w-80 bg-white dark:bg-zinc-800 rounded-xl shadow-xl border border-gray-200 dark:border-zinc-700 z-50 animate-fade-in-up">
              <div className="p-4 border-b border-gray-200 dark:border-zinc-700">
                <h3 className="font-semibold text-gray-900 dark:text-stone-50">Notifications</h3>
              </div>
              <div className="max-h-96 overflow-y-auto">
                <div className="p-3 hover:bg-gray-50 dark:hover:bg-zinc-900 border-b border-gray-100 dark:border-zinc-700">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-gray-500 rounded-full mt-2 animate-pulse-slow"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-stone-50">Indexing Complete</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Successfully indexed 127 documents</p>
                      <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">2 minutes ago</p>
                    </div>
                  </div>
                </div>
                <div className="p-3 hover:bg-gray-50 dark:hover:bg-zinc-900 border-b border-gray-100 dark:border-zinc-700">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-gray-600 rounded-full mt-2 animate-pulse-slow"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-stone-50">AI Summary Ready</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        New summary generated for "Project Report.pdf"
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">5 minutes ago</p>
                    </div>
                  </div>
                </div>
                <div className="p-3 hover:bg-gray-50 dark:hover:bg-zinc-900">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-gray-400 rounded-full mt-2"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-stone-50">Storage Warning</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        Storage is 85% full. Consider cleaning up old files.
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">1 hour ago</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-3 border-t border-gray-200 dark:border-zinc-700">
                <button
                  onClick={handleNotificationNavigation}
                  className="w-full text-center text-xs text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-stone-50"
                >
                  View All Notifications
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-xl transition-colors"
          title="Toggle Theme"
        >
          {theme === "light" ? (
            <Moon className="w-4 h-4 text-gray-600 dark:text-gray-400" />
          ) : (
            <Sun className="w-4 h-4 text-gray-600 dark:text-gray-400" />
          )}
        </button>

        <div className="relative">
          <button
            onClick={() => setShowProfile(!showProfile)}
            className="w-8 h-8 bg-gray-200 dark:bg-zinc-800 rounded-full flex items-center justify-center hover:bg-gray-300 dark:hover:bg-zinc-900 transition-colors"
            title="Profile"
          >
            <User className="w-4 h-4 text-gray-600 dark:text-gray-400" />
          </button>

          {/* Profile Dropdown */}
          {showProfile && (
            <div className="absolute top-full right-0 mt-2 w-64 bg-white dark:bg-zinc-800 rounded-xl shadow-xl border border-gray-200 dark:border-zinc-700 z-50 animate-fade-in-up">
              <div className="p-4 border-b border-gray-200 dark:border-zinc-700">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-300 dark:bg-zinc-700 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-stone-50">Mike</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">mike@gmail.com</p>
                  </div>
                </div>
              </div>
              <div className="p-2">
                <button
                  onClick={() => handleProfileNavigation("/profile")}
                  className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-gray-700 dark:text-stone-50 hover:bg-gray-100 dark:hover:bg-zinc-900 rounded-lg transition-colors"
                >
                  <User className="w-4 h-4" />
                  <span>Profile Settings</span>
                </button>
                <button
                  onClick={() => handleProfileNavigation("/profile/preferences")}
                  className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-gray-700 dark:text-stone-50 hover:bg-gray-100 dark:hover:bg-zinc-900 rounded-lg transition-colors"
                >
                  <Settings className="w-4 h-4" />
                  <span>Preferences</span>
                </button>
                <button className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-gray-700 dark:text-stone-50 hover:bg-gray-100 dark:hover:bg-zinc-900 rounded-lg transition-colors">
                  <Monitor className="w-4 h-4" />
                  <span>About AI Desktop</span>
                </button>
              </div>
              <div className="p-2 border-t border-gray-200 dark:border-zinc-700">
                <button className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                  <X className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Desktop App Controls */}
        <div className="flex items-center space-x-1.5 ml-3 pl-3 border-l border-gray-200 dark:border-zinc-700">
          <button className="p-1 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-md transition-colors" title="Minimize">
            <Minimize2 className="w-3 h-3 text-gray-600 dark:text-gray-400" />
          </button>
          <button className="p-1 hover:bg-gray-100 dark:hover:bg-zinc-800 rounded-md transition-colors" title="Maximize">
            <Square className="w-3 h-3 text-gray-600 dark:text-gray-400" />
          </button>
          <button
            className="p-1 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-md transition-colors group"
            title="Close"
          >
            <X className="w-3 h-3 text-gray-600 dark:text-gray-400 group-hover:text-red-600 dark:group-hover:text-red-400" />
          </button>
        </div>
      </div>
    </nav>
  )
}