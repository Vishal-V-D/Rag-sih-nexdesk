"use client"

import { useState } from "react"
import { useAppStore } from "../../../store/appStore"
import { CheckCircle, Play, Clock, FileText } from "lucide-react"

export default function FinishStep({ onComplete }) {
  const { setupData, startIndexing, indexingStatus, indexingProgress, currentIndexingFile } = useAppStore()
  const [isIndexing, setIsIndexing] = useState(false)
  const [mockFiles] = useState([
    "document1.pdf",
    "presentation.pptx",
    "image1.jpg",
    "audio1.mp3",
    "video1.mp4",
    "document2.docx",
    "spreadsheet.xlsx",
    "image2.png",
  ])
  const [processedFiles, setProcessedFiles] = useState([])

  const startMockIndexing = () => {
    setIsIndexing(true)
    startIndexing()
    simulateIndexing()
  }

  const simulateIndexing = () => {
    let currentIndex = 0
    const interval = setInterval(() => {
      if (currentIndex < mockFiles.length) {
        setProcessedFiles((prev) => [...prev, mockFiles[currentIndex]])
        currentIndex++
      } else {
        clearInterval(interval)
        setIsIndexing(false)
        setTimeout(() => {
          onComplete()
        }, 1000)
      }
    }, 800)
  }

  return (
    <div className="space-y-6 p-8 md:p-12">
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <div className="w-16 h-16 bg-gray-100 dark:bg-neutral-900 rounded-2xl flex items-center justify-center shadow-lg">
            <CheckCircle className="w-8 h-8 text-indigo-500" />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-stone-50">Setup Complete!</h2>
        <p className="text-gray-600 dark:text-gray-400">Review your configuration and start indexing</p>
      </div>

      {/* Configuration Summary */}
      <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl p-6 space-y-4 border-2 border-white">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-stone-50">Configuration Summary</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="font-medium text-gray-700 dark:text-gray-300">Working Folder:</span>
            <p className="text-gray-600 dark:text-gray-400 truncate">{setupData.indexPath}</p>
          </div>
          <div>
            <span className="font-medium text-gray-700 dark:text-gray-300">Storage:</span>
            <p className="text-gray-600 dark:text-gray-400">{setupData.storageOption.toUpperCase()}</p>
          </div>
          <div>
            <span className="font-medium text-gray-700 dark:text-gray-300">Auto Indexing:</span>
            <p className="text-gray-600 dark:text-gray-400">{setupData.autoIndexing ? "Enabled" : "Disabled"}</p>
          </div>
          <div>
            <span className="font-medium text-gray-700 dark:text-gray-300">Vector DB:</span>
            <p className="text-gray-600 dark:text-gray-400">{setupData.vectorDB.toUpperCase()}</p>
          </div>
          <div className="md:col-span-2">
            <span className="font-medium text-gray-700 dark:text-gray-300">File Types:</span>
            <p className="text-gray-600 dark:text-gray-400">{setupData.fileTypes.join(", ").toUpperCase()}</p>
          </div>
        </div>
      </div>

      {/* Indexing Section */}
      {!isIndexing ? (
        <div className="text-center space-y-4">
          <p className="text-gray-600 dark:text-gray-400">Ready to start indexing your files?</p>
          <button
            onClick={startMockIndexing}
            className="bg-gray-900 dark:bg-stone-50 text-white dark:text-gray-900 px-8 py-3 rounded-2xl hover:bg-gray-800 dark:hover:bg-gray-200 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center space-x-2 mx-auto"
          >
            <Play className="w-5 h-5" />
            <span>Start Indexing</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-stone-50">Indexing in Progress</h3>
            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
              <Clock className="w-4 h-4" />
              <span>ETA: {Math.max(0, mockFiles.length - processedFiles.length)} min</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 dark:bg-zinc-700 rounded-full h-3">
            <div
              className="bg-indigo-500 h-3 rounded-full transition-all duration-300"
              style={{ width: `${(processedFiles.length / mockFiles.length) * 100}%` }}
            />
          </div>

          <div className="text-center text-sm text-gray-600 dark:text-gray-400">
            {processedFiles.length} of {mockFiles.length} files processed
          </div>

          {/* File List */}
          <div className="max-h-40 overflow-y-auto space-y-2 p-2 bg-gray-100 dark:bg-neutral-900 rounded-xl border border-gray-200 dark:border-zinc-700">
            {mockFiles.map((file, index) => {
              const isProcessed = processedFiles.includes(file)
              const isCurrent = index === processedFiles.length
              return (
                <div
                  key={file}
                  className={`flex items-center space-x-3 p-3 rounded-lg transition-all ${
                    isProcessed
                      ? "bg-green-50 dark:bg-green-900/20"
                      : isCurrent
                        ? "bg-indigo-50 dark:bg-indigo-900/20"
                        : "bg-white dark:bg-zinc-800"
                  }`}
                >
                  <FileText className="w-4 h-4 text-gray-400" />
                  <span className="flex-1 text-sm text-gray-700 dark:text-gray-300">{file}</span>
                  {isProcessed && <CheckCircle className="w-4 h-4 text-green-500" />}
                  {isCurrent && (
                    <div className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}