"use client"

import { useState, useRef } from "react"
import { useAppStore } from "../../store/appStore"
import { formatFileSize, formatRelativeTime } from "../../utils/helpers"
import { ImageIcon, Music, Video, Grid, List, Search, Filter, Download, Eye, MoreVertical, Upload, Mic, Paperclip, X, Loader2 } from "lucide-react"

export default function Media() {
  const { mediaLibrary, openModal, addFile } = useAppStore()
  const [activeTab, setActiveTab] = useState("all")
  const [viewMode, setViewMode] = useState("grid")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedItem, setSelectedItem] = useState(null)
  const [isSearching, setIsSearching] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const fileInputRef = useRef(null)

  // Mock media data
  const mockMedia = {
    images: [
      {
        id: 1,
        name: "dashboard-screenshot.png",
        type: "image/png",
        size: 2456789,
        url: "/generic-data-dashboard.png",
        thumbnail: "/dashboard-thumbnail.jpg",
        createdAt: "2024-01-15T10:30:00Z",
        dimensions: "1920x1080",
      },
      {
        id: 2,
        name: "team-photo.jpg",
        type: "image/jpeg",
        size: 3456789,
        url: "/diverse-team-outdoor.png",
        thumbnail: "/team-photo-thumbnail.png",
        createdAt: "2024-01-14T14:20:00Z",
        dimensions: "2048x1536",
      },
      {
        id: 3,
        name: "logo-design.svg",
        type: "image/svg+xml",
        size: 45678,
        url: "/generic-logo-design.png",
        thumbnail: "/logo-design-thumbnail.jpg",
        createdAt: "2024-01-13T09:15:00Z",
        dimensions: "512x512",
      },
    ],
    audio: [
      {
        id: 4,
        name: "meeting-recording.mp3",
        type: "audio/mpeg",
        size: 12456789,
        duration: "45:32",
        createdAt: "2024-01-15T11:00:00Z",
      },
      {
        id: 5,
        name: "podcast-episode.wav",
        type: "audio/wav",
        size: 89456789,
        duration: "1:23:45",
        createdAt: "2024-01-12T16:30:00Z",
      },
    ],
    video: [
      {
        id: 6,
        name: "product-demo.mp4",
        type: "video/mp4",
        size: 156789012,
        duration: "12:34",
        thumbnail: "/product-demo-video.png",
        createdAt: "2024-01-14T13:45:00Z",
        dimensions: "1920x1080",
      },
      {
        id: 7,
        name: "tutorial-video.mov",
        type: "video/quicktime",
        size: 234567890,
        duration: "25:18",
        thumbnail: "/tutorial-video.png",
        createdAt: "2024-01-11T10:20:00Z",
        dimensions: "1280x720",
      },
    ],
  }

  const allMedia = [...mockMedia.images, ...mockMedia.audio, ...mockMedia.video]
  const getFilteredMedia = () => {
    let media = allMedia
    if (activeTab !== "all") {
      media = mockMedia[activeTab] || []
    }
    if (searchQuery) {
      media = media.filter((item) => item.name.toLowerCase().includes(searchQuery.toLowerCase()))
    }
    return media
  }

  const filteredMedia = getFilteredMedia()

  const tabs = [
    { id: "all", label: "All Media", icon: Grid, count: allMedia.length },
    { id: "images", label: "Images", icon: ImageIcon, count: mockMedia.images.length },
    { id: "audio", label: "Audio", icon: Music, count: mockMedia.audio.length },
    { id: "video", label: "Video", icon: Video, count: mockMedia.video.length },
  ]

  const getMediaIcon = (type) => {
    if (type.startsWith("image/")) return ImageIcon
    if (type.startsWith("audio/")) return Music
    if (type.startsWith("video/")) return Video
    return Grid
  }

  const handlePreview = (item) => {
    setSelectedItem(item)
  }
  
  const handleSearch = () => {
    if (!searchQuery.trim()) return

    setIsSearching(true)
    setTimeout(() => {
      setIsSearching(false)
    }, 1500)
  }

  const handleClearSearch = () => {
    setSearchQuery("")
  }

  const startVoiceInput = () => {
    // Mock functionality
    setIsListening(true)
    setTimeout(() => {
      setIsListening(false)
      setSearchQuery("Search for all images from last week")
    }, 2000)
  }

  const handleFileUpload = (files) => {
    const fileArray = Array.from(files)
    fileArray.forEach((file) => {
      addFile({
        name: file.name,
        type: file.type,
        size: file.size,
        timestamp: new Date().toISOString(),
      })
    })
  }

  return (
    <div className="min-h-screen  p-8 sm:p-12 relative pb-24">
      <div className="space-y-6 max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-stone-50">Media Library</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Manage your images, audio, and video files</p>
          </div>
          <button onClick={() => fileInputRef.current.click()} className="bg-gray-900 dark:bg-stone-50 text-white dark:text-gray-900 px-6 py-3 rounded-2xl hover:bg-gray-800 dark:hover:bg-gray-200 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center space-x-2">
            <Upload className="w-5 h-5" />
            <span>Upload Media</span>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex items-center space-x-2 bg-gray-100 dark:bg-neutral-900 rounded-xl p-1">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-colors font-medium text-sm ${
                  isActive
                    ? "bg-white dark:bg-zinc-800 shadow text-gray-900 dark:text-stone-50"
                    : "text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-zinc-700"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                <span className="text-xs bg-gray-200 dark:bg-zinc-700 px-2 py-0.5 rounded-full text-gray-600 dark:text-gray-400">{tab.count}</span>
              </button>
            )
          })}
        </div>

        {/* Toolbar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-neutral-900 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded-xl transition-colors text-sm font-medium">
              <Filter className="w-4 h-4 text-gray-600 dark:text-gray-400" />
              <span className="text-gray-600 dark:text-gray-400">Filter</span>
            </button>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-xl transition-colors ${
                viewMode === "grid"
                  ? "bg-gray-200 dark:bg-zinc-700 text-gray-900 dark:text-stone-50"
                  : "hover:bg-gray-100 dark:hover:bg-neutral-900 text-gray-600 dark:text-gray-400"
              }`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-xl transition-colors ${
                viewMode === "list"
                  ? "bg-gray-200 dark:bg-zinc-700 text-gray-900 dark:text-stone-50"
                  : "hover:bg-gray-100 dark:hover:bg-neutral-900 text-gray-600 dark:text-gray-400"
              }`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Media Grid/List */}
        <div className="flex-1 overflow-hidden">
          {filteredMedia.length === 0 ? (
            <div className="flex items-center justify-center h-[calc(100vh-250px)]">
              <div className="text-center space-y-4">
                <ImageIcon className="w-16 h-16 text-gray-400 mx-auto" />
                <h3 className="text-xl font-medium text-gray-900 dark:text-stone-50">No media found</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {searchQuery ? "Try adjusting your search terms" : "Upload your first media file to get started"}
                </p>
                {!searchQuery && (
                  <button onClick={() => fileInputRef.current.click()} className="bg-gray-900 dark:bg-stone-50 text-white dark:text-gray-900 px-6 py-3 rounded-2xl hover:bg-gray-800 dark:hover:bg-gray-200 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105">
                    Upload Media
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div
              className={`h-full overflow-y-auto ${
                viewMode === "grid"
                  ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
                  : "space-y-3"
              }`}
            >
              {filteredMedia.map((item) => {
                const Icon = getMediaIcon(item.type)
                return (
                  <div
                    key={item.id}
                    className={`bg-white dark:bg-zinc-800 rounded-3xl shadow-xl hover:shadow-2xl transition-all cursor-pointer group ${
                      viewMode === "list" ? "flex items-center space-x-4 p-4" : "p-3"
                    }`}
                    onClick={() => handlePreview(item)}
                  >
                    {viewMode === "grid" ? (
                      <div className="space-y-3">
                        <div className="aspect-video bg-gray-100 dark:bg-neutral-900 rounded-2xl overflow-hidden relative">
                          {item.thumbnail || item.type.startsWith("image/") ? (
                            <img
                              src={item.thumbnail || item.url}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <Icon className="w-8 h-8 text-gray-400" />
                            </div>
                          )}
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                            <Eye className="w-6 h-6 text-white" />
                          </div>
                        </div>
                        <div className="space-y-1">
                          <h3 className="font-medium text-gray-900 dark:text-stone-50 text-sm truncate">{item.name}</h3>
                          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                            <span>{formatFileSize(item.size)}</span>
                            {item.duration && <span>{item.duration}</span>}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="w-16 h-16 bg-gray-100 dark:bg-neutral-900 rounded-xl overflow-hidden flex-shrink-0">
                          {item.thumbnail || item.type.startsWith("image/") ? (
                            <img
                              src={item.thumbnail || item.url}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <Icon className="w-6 h-6 text-gray-400" />
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-gray-900 dark:text-stone-50 truncate">{item.name}</h3>
                          <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 mt-1">
                            <span>{formatFileSize(item.size)}</span>
                            {item.duration && <span>{item.duration}</span>}
                            {item.dimensions && <span>{item.dimensions}</span>}
                            <span>{formatRelativeTime(item.createdAt)}</span>
                          </div>
                        </div>
                        <button className="p-2 hover:bg-gray-100 dark:hover:bg-neutral-900 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity">
                          <MoreVertical className="w-4 h-4 text-gray-400" />
                        </button>
                      </>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Preview Modal */}
        {selectedItem && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-2xl w-full max-w-4xl mx-auto max-h-[90vh] overflow-hidden flex flex-col">
              <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-zinc-700">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-stone-50 truncate">{selectedItem.name}</h2>
                <div className="flex items-center space-x-2">
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-neutral-900 rounded-xl">
                    <Download className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  </button>
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-neutral-900 rounded-xl text-gray-600 dark:text-gray-400"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="p-6 max-h-[70vh] overflow-y-auto">
                {selectedItem.type.startsWith("image/") ? (
                  <img
                    src={selectedItem.url || "/placeholder.svg"}
                    alt={selectedItem.name}
                    className="max-w-full max-h-full mx-auto rounded-xl"
                  />
                ) : selectedItem.type.startsWith("video/") ? (
                  <video
                    src={selectedItem.url}
                    controls
                    className="max-w-full max-h-full mx-auto rounded-xl"
                    poster={selectedItem.thumbnail}
                  />
                ) : (
                  <div className="text-center space-y-4 py-8">
                    <Music className="w-16 h-16 text-gray-400 mx-auto" />
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 dark:text-stone-50">{selectedItem.name}</h3>
                      <p className="text-gray-600 dark:text-gray-400">Duration: {selectedItem.duration}</p>
                    </div>
                    <audio src={selectedItem.url} controls className="w-full max-w-md mx-auto" />
                  </div>
                )}
              </div>
              <div className="p-6 border-t border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-neutral-900">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700 dark:text-gray-300">Size:</span>
                    <p className="text-gray-600 dark:text-gray-400">{formatFileSize(selectedItem.size)}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700 dark:text-gray-300">Type:</span>
                    <p className="text-gray-600 dark:text-gray-400">{selectedItem.type}</p>
                  </div>
                  {selectedItem.dimensions && (
                    <div>
                      <span className="font-medium text-gray-700 dark:text-gray-300">Dimensions:</span>
                      <p className="text-gray-600 dark:text-gray-400">{selectedItem.dimensions}</p>
                    </div>
                  )}
                  <div>
                    <span className="font-medium text-gray-700 dark:text-gray-300">Created:</span>
                    <p className="text-gray-600 dark:text-gray-400">{formatRelativeTime(selectedItem.createdAt)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Floating AI Search Bar */}
        <div className="fixed bottom-0 left-0 right-0 z-40 p-4 max-w-full mx-auto">
            <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl flex items-center p-4 max-w-4xl mx-auto border border-gray-200 dark:border-zinc-700">
                <div className="w-10 h-10 bg-gray-900 dark:bg-stone-50 rounded-xl flex items-center justify-center mr-4 shadow-sm">
                    <Search className="w-5 h-5 text-white dark:text-gray-900" />
                </div>
                <input
                    type="text"
                    placeholder="Ask anything about your media, or search across your library..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 bg-transparent text-lg placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none text-gray-900 dark:text-stone-50 border-b-2 border-transparent focus:border-gray-300 dark:focus:border-zinc-500 transition-colors pb-1"
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            handleSearch()
                        }
                    }}
                />
                <div className="flex items-center space-x-3 ml-4">
                    <button
                        onClick={startVoiceInput}
                        className={`p-3 rounded-xl transition-all duration-200 group ${
                            isListening
                                ? "bg-red-100 dark:bg-red-900/20 animate-pulse"
                                : "hover:bg-gray-100 dark:hover:bg-neutral-900"
                        }`}
                        title="Voice input"
                    >
                        <Mic className="w-5 h-5 text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-400 transition-colors" />
                    </button>
                    <button
                        onClick={() => fileInputRef.current?.click()}
                        className="p-3 hover:bg-gray-100 dark:hover:bg-neutral-900 rounded-xl transition-colors group"
                        title="Attach files"
                    >
                        <Paperclip className="w-5 h-5 text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-400 transition-colors" />
                    </button>
                    <button
                        onClick={handleSearch}
                        disabled={isSearching}
                        className="bg-gray-900 dark:bg-stone-50 text-white dark:text-gray-900 px-6 py-3 rounded-2xl hover:bg-gray-800 dark:hover:bg-gray-200 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                        {isSearching ? (
                            <div className="flex items-center space-x-2">
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span>Searching...</span>
                            </div>
                        ) : (
                            "Search"
                        )}
                    </button>
                </div>
            </div>
            <input
                ref={fileInputRef}
                type="file"
                multiple
                className="hidden"
                onChange={(e) => handleFileUpload(e.target.files)}
                accept="image/*,audio/*,video/*"
            />
        </div>
      </div>
    </div>
  )
}