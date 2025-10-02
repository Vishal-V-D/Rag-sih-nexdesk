"use client"

import { useState } from "react"
import { useAppStore } from "../../store/appStore"
import { formatRelativeTime } from "../../utils/helpers"
import {
  Sparkles,
  FileText,
  Clock,
  TrendingUp,
  Plus,
  Send,
  Loader2,
  FolderOpen,
  Check,
  X,
  File,
  Search,
  ExternalLink,
} from "lucide-react"

export default function AISummaries() {
  const { addSummary, summaries, files } = useAppStore()
  const [showGenerator, setShowGenerator] = useState(false)
  const [generatorQuery, setGeneratorQuery] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [showFileSelector, setShowFileSelector] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState([])
  const [conversation, setConversation] = useState([])

  const handleGenerateSummary = async () => {
    if (!generatorQuery.trim()) return

    setIsGenerating(true)

    // Add user's message to conversation
    setConversation((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        type: "user",
        content: generatorQuery,
        timestamp: new Date().toISOString(),
      },
    ])

    // Simulate AI generation process
    setTimeout(() => {
      const summaryContent = `I have generated a new summary based on your request "${generatorQuery}" and the files you selected. It synthesizes key information and provides a high-level overview of the topics discussed.`
      
      const newSummary = {
        id: `summary-${Date.now()}`,
        title: generatorQuery,
        content: summaryContent,
        documentsCount: selectedFiles.length,
        wordCount: 50 + Math.floor(Math.random() * 50),
        accuracy: 90 + Math.floor(Math.random() * 8),
        timestamp: new Date().toISOString(),
      }
      
      // Add new summary and AI's response to conversation
      addSummary(newSummary)
      setConversation((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          type: "bot",
          content: summaryContent,
          timestamp: new Date().toISOString(),
        },
      ])

      setIsGenerating(false)
      setGeneratorQuery("")
      setSelectedFiles([])
      setShowGenerator(false)
    }, 2000)
  }

  const toggleFileSelection = (file) => {
    setSelectedFiles((prev) =>
      prev.some((f) => f.id === file.id) ? prev.filter((f) => f.id !== file.id) : [...prev, file],
    )
  }

  return (
    <div className="space-y-8 min-h-screen bg-white dark:bg-neutral-800 p-8 sm:p-12">
      <div className="text-center space-y-6 pt-8">
        <h1 className="text-5xl font-bold text-gray-900 dark:text-stone-50">AI Summaries</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          Instantly generate concise and accurate summaries from your documents, images, and audio files.
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex justify-center">
          <button
            onClick={() => setShowGenerator(!showGenerator)}
            className="bg-gray-900 dark:bg-stone-50 text-white dark:text-gray-900 px-8 py-3 rounded-2xl hover:bg-gray-800 dark:hover:bg-gray-200 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Generate New Summary</span>
          </button>
        </div>

        {showGenerator && (
          <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl overflow-hidden p-6">
            <div className="flex items-center justify-between border-b border-gray-200 dark:border-zinc-700 pb-4 mb-4">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-stone-50">Summary Generator</h3>
              <button
                onClick={() => setShowGenerator(false)}
                className="p-1 rounded-full text-gray-400 hover:bg-gray-100 dark:hover:bg-zinc-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <div className="w-12 h-12 bg-gray-900 dark:bg-stone-50 rounded-full flex items-center justify-center shadow-sm">
                <Sparkles className="w-6 h-6 text-white dark:text-gray-900" />
              </div>
              <input
                type="text"
                placeholder="What do you want a summary of? e.g., 'Summarize key findings from Q1 reports'"
                value={generatorQuery}
                onChange={(e) => setGeneratorQuery(e.target.value)}
                className="flex-1 bg-transparent text-lg placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none text-gray-900 dark:text-stone-50 border-b-2 border-transparent focus:border-gray-300 dark:focus:border-zinc-500 transition-colors pb-1"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleGenerateSummary()
                }}
              />
              <button
                onClick={handleGenerateSummary}
                disabled={isGenerating || !generatorQuery.trim()}
                className="bg-gray-900 dark:bg-stone-50 text-white dark:text-gray-900 px-6 py-3 rounded-2xl hover:bg-gray-800 dark:hover:bg-gray-200 transition-all duration-200 font-semibold shadow-md disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 disabled:transform-none"
              >
                {isGenerating ? (
                  <div className="flex items-center space-x-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Generating...</span>
                  </div>
                ) : (
                  "Generate"
                )}
              </button>
            </div>
            <div className="mt-6">
              <button
                onClick={() => setShowFileSelector(!showFileSelector)}
                className="text-gray-600 dark:text-gray-400 text-sm flex items-center space-x-2 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
              >
                <FolderOpen className="w-4 h-4" />
                <span>Select Files to Include ({selectedFiles.length})</span>
              </button>
              {showFileSelector && (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4 rounded-xl mt-4 bg-gray-100 dark:bg-neutral-900">
                  {files.length > 0 ? (
                    files.map((file) => (
                      <div
                        key={file.id}
                        onClick={() => toggleFileSelection(file)}
                        className={`flex items-center space-x-2 p-3 rounded-lg cursor-pointer transition-colors ${
                          selectedFiles.some((f) => f.id === file.id)
                            ? "bg-gray-900 dark:bg-gray-200 text-white dark:text-gray-900"
                            : "bg-white dark:bg-zinc-700 hover:bg-gray-200 dark:hover:bg-zinc-600 text-gray-900 dark:text-stone-50"
                        }`}
                      >
                        {selectedFiles.some((f) => f.id === file.id) ? (
                          <Check className="w-4 h-4" />
                        ) : (
                          <File className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                        )}
                        <span className="text-sm font-medium truncate">{file.name}</span>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500 dark:text-gray-400 text-sm">No files uploaded yet.</p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {conversation.length > 0 && (
          <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl p-6 space-y-6">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-stone-50 border-b pb-4 border-gray-200 dark:border-zinc-700">Conversation</h3>
            <div className="space-y-6">
              {conversation.map((message) => (
                <div key={message.id} className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-xl p-4 rounded-3xl shadow-sm ${
                      message.type === "user"
                        ? "bg-gray-900 dark:bg-stone-50 text-white dark:text-gray-900 rounded-br-none"
                        : "bg-gray-100 dark:bg-neutral-900 text-gray-900 dark:text-stone-50 rounded-bl-none"
                    }`}
                  >
                    <p className="leading-relaxed">{message.content}</p>
                    <p className="mt-2 text-xs text-gray-500 dark:text-gray-400 text-right">
                      {formatRelativeTime(message.timestamp)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-stone-50">Recent Summaries</h2>
            <button className="text-gray-600 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors text-sm font-medium">
              View All
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {summaries.map((summary) => (
              <div
                key={summary.id}
                className="bg-white dark:bg-zinc-800 rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-200 dark:border-zinc-700"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-stone-50">{summary.title}</h3>
                  <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                    <Clock className="w-4 h-4" />
                    <span>{formatRelativeTime(summary.timestamp)}</span>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">{summary.content}</p>
                <div className="flex items-center justify-between flex-wrap gap-2 text-xs text-gray-500 dark:text-gray-400">
                  <span className="flex items-center space-x-1">
                    <FolderOpen className="w-3 h-3" />
                    <span>{summary.documentsCount} documents</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <FileText className="w-3 h-3" />
                    <span>{summary.wordCount} words</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <TrendingUp className="w-3 h-3" />
                    <span>{summary.accuracy}% accuracy</span>
                  </span>
                  <button className="flex items-center space-x-1 text-gray-600 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 text-sm font-medium">
                    <ExternalLink className="w-4 h-4" />
                    <span>View</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}