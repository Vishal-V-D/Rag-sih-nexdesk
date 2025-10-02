"use client"

import { useState, useRef } from "react"
import { useAppStore } from "../../../store/appStore"
import { Folder, Database, Settings, ToggleLeft, ToggleRight, Check, X } from "lucide-react"

export default function PreferencesStep({ onNext, onPrevious }) {
  const { setupData, updateSetupData } = useAppStore()
  const [mockFolders, setMockFolders] = useState(setupData.indexedFolders || [])

  const fileInputRef = useRef(null)

  const storageOptions = [
    { id: "sqlite", name: "SQLite", description: "Fast, reliable local database" },
    { id: "duckdb", name: "DuckDB", description: "Analytics-optimized database" },
    { id: "json", name: "Local JSON", description: "Simple file-based storage" },
  ]

  // Trigger hidden file input
  const handleAddFolder = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click()
    }
  }

  // Handle folder selection
  const handleFolderSelect = (event) => {
    const files = event.target.files
    if (files.length > 0) {
      // Extract folder name from first file's relative path
      const folderPath = files[0].webkitRelativePath.split("/")[0]

      const newFolder = {
        id: mockFolders.length + 1,
        path: folderPath,
      }

      const newFoldersList = [...mockFolders, newFolder]
      setMockFolders(newFoldersList)
      updateSetupData({ indexedFolders: newFoldersList })
    }
  }

  const handleRemoveFolder = (folderId) => {
    const newFoldersList = mockFolders.filter((folder) => folder.id !== folderId)
    setMockFolders(newFoldersList)
    updateSetupData({ indexedFolders: newFoldersList })
  }

  return (
    <div className="space-y-6 p-8 md:p-12">
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <div className="w-16 h-16 bg-gray-100 dark:bg-neutral-900 rounded-2xl flex items-center justify-center shadow-lg">
            <Settings className="w-8 h-8 text-indigo-500" />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-stone-50">App Preferences</h2>
        <p className="text-gray-600 dark:text-gray-400">Configure your workspace and storage preferences</p>
      </div>

      <div className="space-y-8">
        {/* Working Folder */}
        <div className="space-y-4 p-4 bg-gray-100 dark:bg-neutral-900 rounded-2xl">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-stone-50">Working Folders</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Choose the folders that will be indexed by the application.
          </p>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {mockFolders.length > 0 ? (
              mockFolders.map((folder) => (
                <div
                  key={folder.id}
                  className="flex items-center justify-between bg-white dark:bg-zinc-800 rounded-xl p-3 shadow-sm"
                >
                  <div className="flex items-center space-x-3 truncate">
                    <Folder className="w-5 h-5 text-gray-500" />
                    <span className="text-sm font-medium text-gray-900 dark:text-stone-50 truncate">
                      {folder.path}
                    </span>
                  </div>
                  <button
                    onClick={() => handleRemoveFolder(folder.id)}
                    className="p-1 rounded-full text-gray-400 hover:bg-gray-100 dark:hover:bg-zinc-700 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500 dark:text-gray-400">No folders selected.</p>
            )}
          </div>

          {/* Hidden input for folder selection */}
          <input
            type="file"
            ref={fileInputRef}
            webkitdirectory="true"
            directory=""
            multiple
            style={{ display: "none" }}
            onChange={handleFolderSelect}
          />

          <button
            onClick={handleAddFolder}
            className="flex items-center space-x-2 px-4 py-3 bg-white dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded-xl transition-colors text-gray-900 dark:text-stone-50 shadow-sm"
          >
            <Folder className="w-4 h-4" />
            <span>Select Folder</span>
          </button>
        </div>

        {/* Storage Option */}
        <div className="space-y-4 p-4 bg-gray-100 dark:bg-neutral-900 rounded-2xl">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-stone-50">Storage Option</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Choose how your indexed data will be stored</p>
          <div className="grid gap-3">
            {storageOptions.map((option) => (
              <label
                key={option.id}
                className={`flex items-center space-x-3 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  setupData.storageOption === option.id
                    ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20"
                    : "border-gray-200 dark:border-zinc-700 hover:border-gray-300 dark:hover:border-zinc-600"
                }`}
              >
                <input
                  type="radio"
                  name="storage"
                  value={option.id}
                  checked={setupData.storageOption === option.id}
                  onChange={(e) => updateSetupData({ storageOption: e.target.value })}
                  className="sr-only"
                />
                <div className="flex items-center justify-center w-8 h-8 bg-white dark:bg-zinc-800 rounded-xl shadow-sm">
                  <Database className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                </div>
                <div className="flex-1">
                  <div className="font-medium text-gray-900 dark:text-stone-50">{option.name}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{option.description}</div>
                </div>
                {setupData.storageOption === option.id && (
                  <div className="w-5 h-5 bg-indigo-500 rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                )}
              </label>
            ))}
          </div>
        </div>

        {/* Auto Indexing */}
        <div className="space-y-4 p-4 bg-gray-100 dark:bg-neutral-900 rounded-2xl">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-stone-50">Auto Indexing</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Automatically index new files as they are added to your workspace
          </p>
          <label className="flex items-center justify-between p-4 bg-white dark:bg-zinc-800 rounded-xl cursor-pointer shadow-sm">
            <span className="font-medium text-gray-900 dark:text-stone-50">Enable incremental indexing</span>
            <button
              type="button"
              onClick={() => updateSetupData({ autoIndexing: !setupData.autoIndexing })}
              className="focus:outline-none"
            >
              {setupData.autoIndexing ? (
                <ToggleRight className="w-8 h-8 text-indigo-500" />
              ) : (
                <ToggleLeft className="w-8 h-8 text-gray-400" />
              )}
            </button>
          </label>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between pt-6">
        <button
          onClick={onPrevious}
          className="px-6 py-3 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
        >
          Previous
        </button>
        <button
          onClick={onNext}
          disabled={mockFolders.length === 0}
          className={`px-6 py-3 rounded-2xl font-semibold transition-all ${
            mockFolders.length > 0
              ? "bg-gray-900 dark:bg-stone-50 text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200 shadow-lg hover:shadow-xl"
              : "bg-gray-200 dark:bg-zinc-700 text-gray-400 dark:text-gray-500 cursor-not-allowed"
          }`}
        >
          Continue
        </button>
      </div>
    </div>
  )
}
