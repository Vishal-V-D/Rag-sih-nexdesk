"use client"

import { useAppStore } from "../../../store/appStore"
import { FileText, ImageIcon, Music, Video, Database, Check, CheckCircle } from "lucide-react"

export default function IndexingSetupStep({ onNext, onPrevious, canProceed }) {
  const { setupData, updateSetupData } = useAppStore()

  const fileTypes = [
    { id: "pdf", name: "PDF Documents", icon: FileText, description: "PDF files and documents" },
    { id: "docx", name: "Word Documents", icon: FileText, description: "DOCX, DOC files" },
    { id: "images", name: "Images", icon: ImageIcon, description: "JPG, PNG, GIF, SVG files" },
    { id: "audio", name: "Audio Files", icon: Music, description: "MP3, WAV, FLAC files" },
    { id: "video", name: "Video Files", icon: Video, description: "MP4, AVI, MOV files" },
  ]

  const vectorDBOptions = [
    { id: "chroma", name: "Chroma", description: "Open-source embedding database" },
    { id: "faiss", name: "FAISS", description: "Facebook AI Similarity Search" },
    { id: "lancedb", name: "LanceDB", description: "Vector database for AI applications" },
  ]

  const toggleFileType = (typeId) => {
    const currentTypes = setupData.fileTypes
    const newTypes = currentTypes.includes(typeId)
      ? currentTypes.filter((t) => t !== typeId)
      : [...currentTypes, typeId]
    updateSetupData({ fileTypes: newTypes })
  }

  return (
    <div className="space-y-6 p-8 md:p-12">
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <div className="w-16 h-16 bg-gray-100 dark:bg-neutral-900 rounded-2xl flex items-center justify-center shadow-lg">
            <Database className="w-8 h-8 text-indigo-500" />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-stone-50">Indexing Setup</h2>
        <p className="text-gray-600 dark:text-gray-400">Choose what types of files to track and index</p>
      </div>

      <div className="space-y-8">
        {/* File Types */}
        <div className="space-y-4 p-4 bg-gray-100 dark:bg-neutral-900 rounded-2xl">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-stone-50">File Types to Track</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Select the types of files you want to include in your index
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {fileTypes.map((type) => {
              const Icon = type.icon
              const isSelected = setupData.fileTypes.includes(type.id)
              return (
                <label
                  key={type.id}
                  className={`flex items-center space-x-3 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                    isSelected
                      ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20"
                      : "border-gray-200 dark:border-zinc-700 hover:border-gray-300 dark:hover:border-zinc-600"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => toggleFileType(type.id)}
                    className="sr-only"
                  />
                  <div
                    className={`flex items-center justify-center w-8 h-8 rounded-xl transition-colors ${
                      isSelected ? "bg-indigo-500 text-white" : "bg-white dark:bg-zinc-800 text-gray-600 dark:text-gray-400 shadow-sm"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-gray-900 dark:text-stone-50">{type.name}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{type.description}</div>
                  </div>
                  {isSelected && (
                    <div className="w-5 h-5 bg-indigo-500 rounded-full flex items-center justify-center">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                  )}
                </label>
              )
            })}
          </div>
        </div>

        {/* Vector Database */}
        <div className="space-y-4 p-4 bg-gray-100 dark:bg-neutral-900 rounded-2xl">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-stone-50">Vector Database</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Choose the vector database for semantic search capabilities
          </p>
          <div className="grid gap-3">
            {vectorDBOptions.map((option) => (
              <label
                key={option.id}
                className={`flex items-center space-x-3 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  setupData.vectorDB === option.id
                    ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20"
                    : "border-gray-200 dark:border-zinc-700 hover:border-gray-300 dark:hover:border-zinc-600"
                }`}
              >
                <input
                  type="radio"
                  name="vectorDB"
                  value={option.id}
                  checked={setupData.vectorDB === option.id}
                  onChange={(e) => updateSetupData({ vectorDB: e.target.value })}
                  className="sr-only"
                />
                <div className="flex items-center justify-center w-8 h-8 bg-white dark:bg-zinc-800 rounded-xl shadow-sm">
                  <Database className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                </div>
                <div className="flex-1">
                  <div className="font-medium text-gray-900 dark:text-stone-50">{option.name}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{option.description}</div>
                </div>
                {setupData.vectorDB === option.id && (
                  <div className="w-5 h-5 bg-indigo-500 rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                )}
              </label>
            ))}
          </div>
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
          disabled={!canProceed}
          className={`px-6 py-3 rounded-2xl font-semibold transition-all ${
            canProceed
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