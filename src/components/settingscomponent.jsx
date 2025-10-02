"use client"

import { useState } from "react"
import { useAppStore } from "../store/appStore"
import { useNavigate } from "react-router-dom"// Added for navigation
import {
  SettingsIcon,
  Database,
  Shield,
  Bell,
  Palette,
  Monitor,
  HardDrive,
  Download,
  Upload,
  Trash2,
  RefreshCw,
  StickyNote,
  X,
  ChevronRight,
  Sun,
  Moon
} from "lucide-react"

export default function Settings() {
  const { theme, toggleTheme, setupData, resetApp } = useAppStore()
  const [activeSection, setActiveSection] = useState("general")
  const [showResetConfirm, setShowResetConfirm] = useState(false)
  const [showSetupWizard, setShowSetupWizard] = useState(false)
  const navigate = useNavigate() // Initialize navigate

  const sections = [
    { id: "general", label: "General", icon: SettingsIcon },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "storage", label: "Storage", icon: Database },
    { id: "indexing", label: "Indexing", icon: HardDrive },
    { id: "notes", label: "Notes", icon: StickyNote },
    { id: "privacy", label: "Privacy", icon: Shield },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "advanced", label: "Advanced", icon: Monitor },
  ]

  const renderNotesSettings = () => (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-stone-50 mb-4">Notes Settings</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-100 dark:bg-neutral-900 rounded-2xl">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-stone-50">Auto-save Notes</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Automatically save notes as you type</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-zinc-600 peer-checked:bg-indigo-600"></div>
            </label>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-100 dark:bg-neutral-900 rounded-2xl">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-stone-50">Default Note Format</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Choose default format for new notes</p>
            </div>
            <select className="px-4 py-2 bg-white dark:bg-zinc-800 border border-gray-300 dark:border-zinc-700 rounded-xl text-gray-900 dark:text-stone-50">
              <option value="markdown" selected>
                Markdown
              </option>
              <option value="rich-text">Rich Text</option>
              <option value="plain-text">Plain Text</option>
            </select>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-100 dark:bg-neutral-900 rounded-2xl">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-stone-50">Note Encryption</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Encrypt sensitive notes locally</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-zinc-600 peer-checked:bg-indigo-600"></div>
            </label>
          </div>
        </div>
      </div>
    </div>
  )

  const renderGeneralSettings = () => (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-stone-50 mb-4">General Settings</h3>
        <div className="space-y-4">
          <div className="p-4 bg-gray-100 dark:bg-neutral-900 border border-gray-200 dark:border-zinc-700 rounded-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-gray-900 dark:text-stone-50">Setup Wizard</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Re-run the initial setup to reconfigure your AI Desktop
                </p>
              </div>
              <button
                onClick={() => setShowSetupWizard(true)}
                className="px-4 py-2 bg-gray-900 dark:bg-stone-50 hover:bg-gray-800 dark:hover:bg-gray-200 text-white dark:text-gray-900 rounded-xl transition-colors font-medium"
              >
                Launch Setup
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-100 dark:bg-neutral-900 rounded-2xl">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-stone-50">Working Directory</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">{setupData.indexPath || "Not set"}</p>
            </div>
            <button className="px-4 py-2 bg-white dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded-xl transition-colors text-gray-900 dark:text-stone-50">
              Change
            </button>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-100 dark:bg-neutral-900 rounded-2xl">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-stone-50">Language</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Choose your preferred language</p>
            </div>
            <select className="px-4 py-2 bg-white dark:bg-zinc-800 border border-gray-300 dark:border-zinc-700 rounded-xl text-gray-900 dark:text-stone-50">
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
              <option value="zh">Chinese</option>
            </select>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-100 dark:bg-neutral-900 rounded-2xl">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-stone-50">Auto-save Interval</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Automatically save changes every 5 minutes</p>
            </div>
            <select className="px-4 py-2 bg-white dark:bg-zinc-800 border border-gray-300 dark:border-zinc-700 rounded-xl text-gray-900 dark:text-stone-50">
              <option value="1">1 minute</option>
              <option value="5" selected>
                5 minutes
              </option>
              <option value="10">10 minutes</option>
              <option value="30">30 minutes</option>
            </select>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-100 dark:bg-neutral-900 rounded-2xl">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-stone-50">Startup Behavior</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">What to do when the app starts</p>
            </div>
            <select className="px-4 py-2 bg-white dark:bg-zinc-800 border border-gray-300 dark:border-zinc-700 rounded-xl text-gray-900 dark:text-stone-50">
              <option value="home">Open Home</option>
              <option value="dashboard">Open Dashboard</option>
              <option value="last">Resume Last Session</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  )

  const renderAppearanceSettings = () => (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-stone-50 mb-4">Appearance</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-100 dark:bg-neutral-900 rounded-2xl">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-stone-50">Theme</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Choose your preferred color scheme</p>
            </div>
            <button
              onClick={toggleTheme}
              className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-zinc-800 border border-gray-300 dark:border-zinc-700 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded-xl transition-colors text-gray-900 dark:text-stone-50"
            >
              {theme === "light" ? (
                <>
                  <Sun className="w-4 h-4" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4" />
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-100 dark:bg-neutral-900 rounded-2xl">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-stone-50">Font Size</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Adjust the interface font size</p>
            </div>
            <select className="px-4 py-2 bg-white dark:bg-zinc-800 border border-gray-300 dark:border-zinc-700 rounded-xl text-gray-900 dark:text-stone-50">
              <option value="small">Small</option>
              <option value="medium" selected>
                Medium
              </option>
              <option value="large">Large</option>
            </select>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-100 dark:bg-neutral-900 rounded-2xl">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-stone-50">Compact Mode</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Use more compact spacing in the interface</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-zinc-600 peer-checked:bg-indigo-600"></div>
            </label>
          </div>
        </div>
      </div>
    </div>
  )

  const renderStorageSettings = () => (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-stone-50 mb-4">Storage Settings</h3>
        <div className="space-y-4">
          <div className="p-4 bg-gray-100 dark:bg-neutral-900 rounded-2xl">
            <h4 className="font-medium text-gray-900 dark:text-stone-50 mb-2">Storage Usage</h4>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Indexed Files</span>
                <span className="font-medium">1.2 GB</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-zinc-700 rounded-full h-2">
                <div className="bg-indigo-500 h-2 rounded-full" style={{ width: "45%" }} />
              </div>
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                <span>1.2 GB used</span>
                <span>2.8 GB available</span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-100 dark:bg-neutral-900 rounded-2xl">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-stone-50">Database Type</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">{setupData.storageOption?.toUpperCase()}</p>
            </div>
            <button className="px-4 py-2 bg-white dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded-xl transition-colors text-gray-900 dark:text-stone-50">
              Change
            </button>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-100 dark:bg-neutral-900 rounded-2xl">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-stone-50">Cache Size Limit</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Maximum cache size for faster access</p>
            </div>
            <select className="px-4 py-2 bg-white dark:bg-zinc-800 border border-gray-300 dark:border-zinc-700 rounded-xl text-gray-900 dark:text-stone-50">
              <option value="500">500 MB</option>
              <option value="1000" selected>
                1 GB
              </option>
              <option value="2000">2 GB</option>
              <option value="5000">5 GB</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  )

  const renderIndexingSettings = () => (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-stone-50 mb-4">Indexing Settings</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-100 dark:bg-neutral-900 rounded-2xl">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-stone-50">Auto Indexing</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Automatically index new files when they are added
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked={setupData.autoIndexing} className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-zinc-600 peer-checked:bg-indigo-600"></div>
            </label>
          </div>
          <div className="p-4 bg-gray-100 dark:bg-neutral-900 rounded-2xl">
            <h4 className="font-medium text-gray-900 dark:text-stone-50 mb-3">File Types</h4>
            <div className="grid grid-cols-2 gap-3">
              {["PDF", "DOCX", "Images", "Audio", "Video"].map((type) => (
                <label key={type} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    defaultChecked={setupData.fileTypes?.includes(type.toLowerCase())}
                    className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{type}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-100 dark:bg-neutral-900 rounded-2xl">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-stone-50">Vector Database</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">{setupData.vectorDB?.toUpperCase()}</p>
            </div>
            <button className="px-4 py-2 bg-white dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded-xl transition-colors text-gray-900 dark:text-stone-50">
              Change
            </button>
          </div>
        </div>
      </div>
    </div>
  )
  
  const renderPrivacySettings = () => (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-stone-50 mb-4">Privacy Settings</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-100 dark:bg-neutral-900 rounded-2xl">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-stone-50">Data Sharing</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Share anonymized usage data to help improve the app</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-zinc-600 peer-checked:bg-indigo-600"></div>
            </label>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-100 dark:bg-neutral-900 rounded-2xl">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-stone-50">Local-only Mode</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Run all AI models and data processing locally</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-zinc-600 peer-checked:bg-indigo-600"></div>
            </label>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-100 dark:bg-neutral-900 rounded-2xl">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-stone-50">Data Deletion</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Permanently delete all your data</p>
            </div>
            <button className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl transition-colors font-medium">
              Delete Data
            </button>
          </div>
        </div>
      </div>
    </div>
  )

  const renderNotificationsSettings = () => (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-stone-50 mb-4">Notifications</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-gray-100 dark:bg-neutral-900 rounded-2xl">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-stone-50">Push Notifications</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">Receive desktop notifications for updates</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-zinc-600 peer-checked:bg-indigo-600"></div>
            </label>
          </div>
          <div className="p-4 bg-gray-100 dark:bg-neutral-900 rounded-2xl">
            <h4 className="font-medium text-gray-900 dark:text-stone-50 mb-3">Notification Events</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {["Task Reminders", "New Summary Ready", "Indexing Complete", "Mentions"].map((event) => (
                <label key={event} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{event}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderAdvancedSettings = () => (
    <div className="space-y-6">
      <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-stone-50 mb-4">Advanced Settings</h3>
        <div className="space-y-4">
          <div className="p-4 bg-gray-100 dark:bg-neutral-900 rounded-2xl">
            <h4 className="font-medium text-gray-900 dark:text-stone-50 mb-3">Data Management</h4>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-between p-3 bg-white dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded-xl transition-colors">
                <div className="flex items-center space-x-3">
                  <Download className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <div className="text-left">
                    <p className="font-medium text-gray-900 dark:text-stone-50">Export Data</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Download all your data</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
              <button className="w-full flex items-center justify-between p-3 bg-white dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded-xl transition-colors">
                <div className="flex items-center space-x-3">
                  <Upload className="w-5 h-5 text-green-600 dark:text-green-400" />
                  <div className="text-left">
                    <p className="font-medium text-gray-900 dark:text-stone-50">Import Data</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Restore from backup</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
              <button className="w-full flex items-center justify-between p-3 bg-white dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded-xl transition-colors">
                <div className="flex items-center space-x-3">
                  <RefreshCw className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  <div className="text-left">
                    <p className="font-medium text-gray-900 dark:text-stone-50">Rebuild Index</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Recreate search index</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          </div>
          <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl">
            <h4 className="font-medium text-red-900 dark:text-red-100 mb-3">Danger Zone</h4>
            <button
              onClick={() => setShowResetConfirm(true)}
              className="w-full flex items-center justify-center space-x-2 p-3 bg-red-600 hover:bg-red-700 text-white rounded-xl transition-colors"
            >
              <Trash2 className="w-5 h-5" />
              <span>Reset Application</span>
            </button>
            <p className="text-sm text-red-700 dark:text-red-300 mt-2">
              This will delete all data and return to setup wizard
            </p>
          </div>
        </div>
      </div>
    </div>
  )

  const renderSectionContent = () => {
    switch (activeSection) {
      case "general":
        return renderGeneralSettings()
      case "appearance":
        return renderAppearanceSettings()
      case "storage":
        return renderStorageSettings()
      case "indexing":
        return renderIndexingSettings()
      case "notes":
        return renderNotesSettings()
      case "privacy":
        return renderPrivacySettings()
      case "notifications":
        return renderNotificationsSettings()
      case "advanced":
        return renderAdvancedSettings()
      default:
        return (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400">Settings section coming soon...</p>
          </div>
        )
    }
  }



const handleReset = () => {
  resetApp()           // your reset logic
  setShowResetConfirm(false)
  setShowSetupWizard(false)
  navigate("/setup")   // ✅ React Router navigation
}

  return (
    <div className="min-h-screen flex ">
      {/* Settings Sidebar */}
      <div className="w-64 border-r border-gray-200 dark:border-zinc-700 flex-shrink-0">
        <div className="p-6 border-b border-gray-200 dark:border-zinc-700">
          <h2 className="text-lg font-bold text-gray-900 dark:text-stone-50">Settings</h2>
        </div>
        <nav className="p-4 space-y-2">
          {sections.map((section) => {
            const Icon = section.icon
            const isActive = activeSection === section.id
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-colors ${
                  isActive
                    ? "bg-gray-100 dark:bg-zinc-800 text-gray-900 dark:text-stone-50"
                    : "hover:bg-gray-50 dark:hover:bg-neutral-900 text-gray-700 dark:text-gray-300"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{section.label}</span>
              </button>
            )
          })}
        </nav>
      </div>

      {/* Settings Content */}
      <div className="flex-1 overflow-y-auto ">
        <div className="p-8 max-w-4xl mx-auto">{renderSectionContent()}</div>
      </div>

      {/* Setup Wizard Modal */}
      {showSetupWizard && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-2xl w-full max-w-2xl mx-auto max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-stone-50">Setup Wizard</h3>
                <button
                  onClick={() => setShowSetupWizard(false)}
                  className="p-2 rounded-full text-gray-400 hover:bg-gray-100 dark:hover:bg-neutral-900 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-6">
                <div className="p-4 bg-gray-100 dark:bg-neutral-900 rounded-2xl">
                  <h4 className="font-medium text-gray-900 dark:text-stone-50 mb-2">Welcome Back!</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Reconfigure your AI Desktop settings. This will guide you through updating your preferences.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-100 dark:bg-neutral-900 border border-gray-200 dark:border-zinc-700 rounded-2xl">
                    <h5 className="font-medium text-gray-900 dark:text-stone-50 mb-2">Storage Settings</h5>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Update your storage and indexing preferences
                    </p>
                  </div>
                  <div className="p-4 bg-gray-100 dark:bg-neutral-900 border border-gray-200 dark:border-zinc-700 rounded-2xl">
                    <h5 className="font-medium text-gray-900 dark:text-stone-50 mb-2">AI Models</h5>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Configure your preferred AI models and providers
                    </p>
                  </div>
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => setShowSetupWizard(false)}
                    className="px-6 py-3 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                 <button
  onClick={handleReset}
  className="px-6 py-3 bg-gray-900 dark:bg-stone-50 hover:bg-gray-800 dark:hover:bg-gray-200 text-white dark:text-gray-900 rounded-2xl transition-colors font-semibold"
>
  Start Setup
</button>

                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reset Confirmation Modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-2xl w-full max-w-md mx-4">
            <div className="p-8 space-y-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
                  <Trash2 className="w-6 h-6 text-red-600 dark:text-red-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-stone-50">Reset Application</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">This action cannot be undone</p>
                </div>
              </div>
              <p className="text-gray-700 dark:text-gray-300">
                Are you sure you want to reset the application? This will delete all your data, settings, and return you
                to the setup wizard.
              </p>
              <div className="flex space-x-3 justify-end">
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="flex-1 px-6 py-3 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleReset}
                  className="flex-1 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-2xl transition-colors font-semibold"
                >
                  Reset App
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}