"use client"

import { useState } from "react"
import { useAppStore } from "../../store/appStore"
import { formatFileSize } from "../../utils/helpers"
import {
  FileText,
  ImageIcon,
  Music,
  Video,
  Download,
  ZoomIn,
  ZoomOut,
  RotateCw,
  Maximize,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

export default function Viewer() {
  const { recentFiles } = useAppStore()
  const [selectedFile, setSelectedFile] = useState(null)
  const [zoomLevel, setZoomLevel] = useState(100)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(50)

  // Mock files for demonstration
  const mockFiles = [
    {
      id: 1,
      name: "project-proposal.pdf",
      type: "application/pdf",
      size: 2456789,
      url: "/pdf-document-preview.png",
      content: "This is a sample PDF document content preview...",
    },
    {
      id: 2,
      name: "dashboard-screenshot.png",
      type: "image/png",
      size: 1234567,
      url: "/generic-data-dashboard.png",
      dimensions: "1920x1080",
    },
    {
      id: 3,
      name: "team-photo.jpg",
      type: "image/jpeg",
      size: 3456789,
      url: "/diverse-team-outdoor.png",
      dimensions: "2048x1536",
    },
    {
      id: 4,
      name: "meeting-recording.mp3",
      type: "audio/mpeg",
      size: 12456789,
      duration: "45:32",
      url: "/audio-waveform.png",
    },
    {
      id: 5,
      name: "product-demo.mp4",
      type: "video/mp4",
      size: 156789012,
      duration: "12:34",
      url: "/modern-video-player.png",
      thumbnail: "/product-demo-video.png",
    },
  ]

  const displayFiles = recentFiles.length > 0 ? recentFiles : mockFiles

  const getFileIcon = (type) => {
    if (type.startsWith("image/")) return ImageIcon
    if (type.startsWith("audio/")) return Music
    if (type.startsWith("video/")) return Video
    return FileText
  }

  const getFileTypeColor = (type) => {
    if (type.startsWith("image/")) return "text-green-600 dark:text-green-400"
    if (type.startsWith("audio/")) return "text-blue-600 dark:text-blue-400"
    if (type.startsWith("video/")) return "text-purple-600 dark:text-purple-400"
    return "text-gray-600 dark:text-gray-400"
  }

  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(prev + 25, 200))
  }

  const handleZoomOut = () => {
    setZoomLevel((prev) => Math.max(prev - 25, 25))
  }

  const handleZoomReset = () => {
    setZoomLevel(100)
  }

  const renderFilePreview = (file) => {
    if (!file) return null

    if (file.type.startsWith("image/")) {
      return (
        <div className="flex-1 flex items-center justify-center rounded-lg overflow-hidden">
          <div className="relative">
            <img
              src={file.url || "/placeholder.svg"}
              alt={file.name}
              className="max-w-full max-h-full object-contain transition-transform duration-200"
              style={{ transform: `scale(${zoomLevel / 100})`, maxHeight: "75vh" }}
            />
          </div>
        </div>
      )
    }

    if (file.type.startsWith("video/")) {
      return (
        <div className="flex-1 flex items-center justify-center rounded-lg overflow-hidden">
          <div className="w-full max-w-4xl">
            <video
              src={file.url}
              poster={file.thumbnail}
              controls
              className="w-full h-auto rounded-lg"
              style={{ maxHeight: "70vh" }}
            />
          </div>
        </div>
      )
    }

    if (file.type.startsWith("audio/")) {
      return (
        <div className="flex-1 flex items-center justify-center rounded-lg">
          <div className="text-center space-y-6 p-8">
            <div className="w-24 h-24 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto">
              <Music className="w-12 h-12 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">{file.name}</h3>
              <p className="text-gray-600 dark:text-gray-400">Duration: {file.duration}</p>
            </div>
            <div className="w-full max-w-md mx-auto">
              <audio src={file.url} controls className="w-full" />
            </div>
          </div>
        </div>
      )
    }

    if (file.type === "application/pdf") {
      return (
        <div className="flex-1 rounded-lg overflow-y-auto p-4">
          <div className="max-w-4xl mx-auto bg-white dark:bg-zinc-700 rounded-lg shadow-lg p-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3 mb-6">
                <FileText className="w-8 h-8 text-red-600" />
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{file.name}</h3>
                  <p className="text-gray-600 dark:text-gray-400">PDF Document</p>
                </div>
              </div>
              <div className="prose dark:prose-invert max-w-none">
                <h2>Project Proposal</h2>
                <p>
                  This document outlines the key objectives and deliverables for the upcoming project. The proposal
                  includes detailed timelines, budget allocations, and resource requirements.
                </p>
                <h3>Executive Summary</h3>
                <p>
                  Our team has identified a significant opportunity to enhance the current system architecture and
                  improve overall performance. This proposal presents a comprehensive plan to achieve these goals within
                  the specified timeframe and budget constraints.
                </p>
                <h3>Key Objectives</h3>
                <ul>
                  <li>Improve system performance by 40%</li>
                  <li>Reduce operational costs by 25%</li>
                  <li>Enhance user experience and satisfaction</li>
                  <li>Implement modern security protocols</li>
                </ul>
                <h3>Timeline</h3>
                <p>
                  The project is expected to be completed within 6 months, with major milestones scheduled at regular
                  intervals to ensure progress tracking and quality assurance.
                </p>
              </div>
            </div>
          </div>
        </div>
      )
    }

    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center space-y-4">
          <FileText className="w-16 h-16 text-gray-400 mx-auto" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">Preview not available</h3>
          <p className="text-gray-600 dark:text-gray-400">This file type cannot be previewed</p>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col md:flex-row bg-gray-50 dark:bg-neutral-900 p-6">
      <div className="flex-1 flex bg-white dark:bg-zinc-800 rounded-3xl shadow-xl overflow-hidden">
        {/* File List Sidebar */}
        <div className="w-full md:w-80 border-r border-gray-200 dark:border-gray-700 flex flex-col shrink-0">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">File Viewer</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Select a file to preview</p>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {displayFiles.map((file) => {
              const Icon = getFileIcon(file.type)
              const isSelected = selectedFile?.id === file.id
              return (
                <button
                  key={file.id}
                  onClick={() => setSelectedFile(file)}
                  className={`w-full flex items-center space-x-3 p-3 rounded-xl text-left transition-colors ${
                    isSelected
                      ? "bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-200 dark:border-indigo-700"
                      : "hover:bg-gray-50 dark:hover:bg-neutral-700"
                  }`}
                >
                  <div className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-zinc-900">
                    <Icon className={`w-5 h-5 ${getFileTypeColor(file.type)}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">{file.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{formatFileSize(file.size)}</p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Main Viewer Area */}
        <div className="flex-1 flex flex-col bg-gray-50 dark:bg-neutral-900">
          {selectedFile ? (
            <>
              {/* Toolbar */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-zinc-800 rounded-tr-3xl">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                      <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                      <ChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    </button>
                  </div>
                  <div className="h-6 w-px bg-gray-300 dark:bg-gray-600" />
                  <h3 className="font-medium text-gray-900 dark:text-gray-100 truncate">{selectedFile.name}</h3>
                </div>
                <div className="flex items-center space-x-2">
                  {selectedFile.type.startsWith("image/") && (
                    <>
                      <button
                        onClick={handleZoomOut}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                      >
                        <ZoomOut className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                      </button>
                      <span className="text-sm text-gray-600 dark:text-gray-400 min-w-10 text-center">{zoomLevel}%</span>
                      <button
                        onClick={handleZoomIn}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                      >
                        <ZoomIn className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                      </button>
                      <button
                        onClick={handleZoomReset}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                      >
                        <RotateCw className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                      </button>
                    </>
                  )}
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                    <Maximize className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  </button>
                  <button className="p-2 bg-gray-900 dark:bg-stone-50 rounded-lg transition-colors hover:bg-gray-800 dark:hover:bg-gray-200">
                    <Download className="w-5 h-5 text-white dark:text-gray-900" />
                  </button>
                </div>
              </div>

              {/* File Preview */}
              <div className="flex-1 p-8 overflow-y-auto">
                {renderFilePreview(selectedFile)}
              </div>

              {/* File Info */}
              <div className="p-6 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-zinc-800">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700 dark:text-gray-300">Size:</span>
                    <p className="text-gray-600 dark:text-gray-400">{formatFileSize(selectedFile.size)}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700 dark:text-gray-300">Type:</span>
                    <p className="text-gray-600 dark:text-gray-400">{selectedFile.type}</p>
                  </div>
                  {selectedFile.dimensions && (
                    <div>
                      <span className="font-medium text-gray-700 dark:text-gray-300">Dimensions:</span>
                      <p className="text-gray-600 dark:text-gray-400">{selectedFile.dimensions}</p>
                    </div>
                  )}
                  {selectedFile.duration && (
                    <div>
                      <span className="font-medium text-gray-700 dark:text-gray-300">Duration:</span>
                      <p className="text-gray-600 dark:text-gray-400">{selectedFile.duration}</p>
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center space-y-4">
                <FileText className="w-16 h-16 text-gray-400 mx-auto" />
                <h3 className="text-xl font-medium text-gray-900 dark:text-gray-100">No file selected</h3>
                <p className="text-gray-600 dark:text-gray-400">Choose a file from the sidebar to preview it</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}