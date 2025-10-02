"use client"

import { useState, useRef } from "react"
import { useAppStore } from "../store/appStore"
import { Upload, X, File, CheckCircle, AlertCircle } from "lucide-react"
import { formatFileSize } from "../utils/helpers"

export default function UploadModal() {
  const { closeModal, addRecentFile, addHistoryEntry } = useAppStore()
  const [dragActive, setDragActive] = useState(false)
  const [files, setFiles] = useState([])
  const [uploading, setUploading] = useState(false)
  const fileInputRef = useRef(null)

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    const droppedFiles = Array.from(e.dataTransfer.files)
    processFiles(droppedFiles)
  }

  const handleFileSelect = (e) => {
    const selectedFiles = Array.from(e.target.files)
    processFiles(selectedFiles)
  }

  const processFiles = (fileList) => {
    const processedFiles = fileList.map((file) => ({
      id: Date.now() + Math.random(),
      file,
      name: file.name,
      size: file.size,
      type: file.type,
      status: "pending", // pending, processing, completed, error
      progress: 0,
    }))
    setFiles(processedFiles)
  }

  const startUpload = async () => {
    setUploading(true)

    for (const fileItem of files) {
      setFiles((prev) => prev.map((f) => (f.id === fileItem.id ? { ...f, status: "processing" } : f)))

      // Simulate upload progress
      for (let progress = 0; progress <= 100; progress += 10) {
        await new Promise((resolve) => setTimeout(resolve, 100))
        setFiles((prev) => prev.map((f) => (f.id === fileItem.id ? { ...f, progress } : f)))
      }

      // Mark as completed
      setFiles((prev) => prev.map((f) => (f.id === fileItem.id ? { ...f, status: "completed", progress: 100 } : f)))

      // Add to recent files
      addRecentFile({
        name: fileItem.name,
        path: `/uploads/${fileItem.name}`,
        type: fileItem.type,
        size: fileItem.size,
        timestamp: new Date().toISOString(),
      })

      // Add to history
      addHistoryEntry({
        type: "upload",
        fileName: fileItem.name,
        fileSize: fileItem.size,
      })
    }

    setUploading(false)
  }

  const removeFile = (fileId) => {
    setFiles((prev) => prev.filter((f) => f.id !== fileId))
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "error":
        return <AlertCircle className="w-4 h-4 text-red-500" />
      case "processing":
        return <div className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      default:
        return <File className="w-4 h-4 text-gray-400" />
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl mx-4 max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <Upload className="w-5 h-5 text-indigo-500" />
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Upload Files</h2>
          </div>
          <button onClick={closeModal} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
            <X className="w-4 h-4 text-gray-400" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 p-6 overflow-y-auto">
          {files.length === 0 ? (
            <div
              className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
                dragActive
                  ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20"
                  : "border-gray-300 dark:border-gray-600"
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                Drop files here or click to browse
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Support for PDF, DOCX, images, audio, and video files
              </p>
              <button onClick={() => fileInputRef.current?.click()} className="gradient-button px-6 py-2">
                Choose Files
              </button>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                onChange={handleFileSelect}
                className="hidden"
                accept=".pdf,.docx,.doc,.jpg,.jpeg,.png,.gif,.mp3,.wav,.mp4,.avi,.mov"
              />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">
                  Files to Upload ({files.length})
                </h3>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300"
                >
                  Add More
                </button>
              </div>

              <div className="space-y-3 max-h-60 overflow-y-auto">
                {files.map((fileItem) => (
                  <div
                    key={fileItem.id}
                    className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                  >
                    {getStatusIcon(fileItem.status)}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">{fileItem.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{formatFileSize(fileItem.size)}</p>
                      {fileItem.status === "processing" && (
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-1.5 mt-2">
                          <div
                            className="bg-indigo-500 h-1.5 rounded-full transition-all duration-300"
                            style={{ width: `${fileItem.progress}%` }}
                          />
                        </div>
                      )}
                    </div>
                    {fileItem.status === "pending" && (
                      <button
                        onClick={() => removeFile(fileItem.id)}
                        className="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded"
                      >
                        <X className="w-3 h-3 text-gray-400" />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                multiple
                onChange={handleFileSelect}
                className="hidden"
                accept=".pdf,.docx,.doc,.jpg,.jpeg,.png,.gif,.mp3,.wav,.mp4,.avi,.mov"
              />
            </div>
          )}
        </div>

        {/* Footer */}
        {files.length > 0 && (
          <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex justify-between">
            <button
              onClick={() => setFiles([])}
              className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
              disabled={uploading}
            >
              Clear All
            </button>
            <button
              onClick={startUpload}
              disabled={uploading || files.every((f) => f.status === "completed")}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                uploading || files.every((f) => f.status === "completed")
                  ? "bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed"
                  : "gradient-button"
              }`}
            >
              {uploading ? "Uploading..." : "Start Upload"}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
