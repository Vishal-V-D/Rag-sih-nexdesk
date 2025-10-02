"use client"

import { useState, useRef } from "react"
import { useAppStore } from "../../store/appStore"
import { formatRelativeTime } from "../../utils/helpers"
import { FileText, Search, Star, Calendar, Tag, Download, Sparkles, Brain, X, Loader2, Music, Mic, BookOpen, ExternalLink, Clock, FolderOpen, Hash, ChevronRight, Upload, Paperclip, Check } from "lucide-react"

export default function Summaries() {
  const { notes, indexedFiles, addFile } = useAppStore()
  const [searchQuery, setSearchQuery] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [selectedSummary, setSelectedSummary] = useState(null)
  const [showGeneratorModal, setShowGeneratorModal] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [generationProgress, setGenerationProgress] = useState(0)
  const [generationStatus, setGenerationStatus] = useState("Waiting for input...")
  const [generatorQuery, setGeneratorQuery] = useState("")
  const [generatorFilepath, setGeneratorFilepath] = useState("")
  const [showFileSelection, setShowFileSelection] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState([])
  const fileInputRef = useRef(null)

  // Mock summaries data with richer details
  const mockSummaries = [
    {
      id: 1,
      title: "Q1 Project Planning Meeting Summary",
      sourceFile: "meeting-notes-q1-2024.docx",
      type: "meeting",
      summary:
        "The Q1 planning meeting covered budget allocation, timeline adjustments, and resource requirements. Key decisions include increasing the development team by 2 members, extending the project deadline by 3 weeks, and allocating additional budget for AI integration.",
      keyPoints: [
        "Budget increase approved for AI integration",
        "Development team expansion by 2 members",
        "Project deadline extended by 3 weeks",
        "New security protocols to be implemented",
      ],
      tags: ["meeting", "planning", "q1", "budget"],
      confidence: 92,
      createdAt: "2024-01-15T14:30:00Z",
      starred: true,
      citations: [
        { file: "meeting-notes-q1-2024.docx", page: "3" },
        { file: "financial-report-2024.xlsx", page: "5" },
      ],
    },
    {
      id: 2,
      title: "Research Paper: AI in Document Processing",
      sourceFile: "ai-document-processing-research.pdf",
      type: "research",
      summary:
        "This research paper explores the latest advances in AI-powered document processing, including natural language processing, optical character recognition, and semantic analysis.",
      keyPoints: [
        "NLP models show 95% accuracy in text extraction",
        "OCR technology improved by 40% with new algorithms",
        "Semantic analysis enables better content understanding",
        "Multi-modal approaches yield best results",
      ],
      tags: ["research", "ai", "nlp", "ocr"],
      confidence: 88,
      createdAt: "2024-01-14T11:20:00Z",
      starred: false,
      citations: [
        { file: "ai-document-processing-research.pdf", page: "12" },
        { file: "whitepaper-on-ocr.pdf", page: "7" },
      ],
    },
    {
      id: 3,
      title: "Customer Feedback Analysis",
      sourceFile: "customer-feedback-jan-2024.xlsx",
      type: "analysis",
      summary:
        "Analysis of customer feedback from January 2024 reveals high satisfaction with the new features but concerns about performance and mobile experience.",
      keyPoints: [
        "Overall satisfaction score: 4.2/5",
        "AI search feature highly appreciated",
        "Performance concerns from 34% of users",
        "Mobile experience needs improvement",
      ],
      tags: ["feedback", "analysis", "customers", "satisfaction"],
      confidence: 85,
      createdAt: "2024-01-13T16:45:00Z",
      starred: true,
      citations: [
        { file: "customer-feedback-jan-2024.xlsx", page: "2" },
        { file: "user-surveys-jan.csv", timestamp: "00:15:30" },
      ],
    },
    {
      id: 4,
      title: "Technical Architecture Review",
      sourceFile: "architecture-review-2024.md",
      type: "technical",
      summary:
        "Comprehensive review of the current system architecture identifying bottlenecks, security vulnerabilities, and scalability issues. Recommendations include microservices migration, database optimization, and implementation of caching layers.",
      keyPoints: [
        "Database queries need optimization",
        "Microservices architecture recommended",
        "Caching layer implementation required",
        "Security audit reveals 3 critical issues",
      ],
      tags: ["architecture", "technical", "review", "performance"],
      confidence: 91,
      createdAt: "2024-01-12T09:30:00Z",
      starred: false,
      citations: [
        { file: "architecture-review-2024.md", page: "1" },
        { file: "security-audit-report.pdf", page: "8" },
      ],
    },
  ]

  const displaySummaries = mockSummaries
  const filteredSummaries = displaySummaries.filter((summary) => {
    const matchesSearch =
      summary.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      summary.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      summary.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesType = filterType === "all" || summary.type === filterType
    return matchesSearch && matchesType
  })

  const summaryTypes = [
    { value: "all", label: "All Types" },
    { value: "meeting", label: "Meetings" },
    { value: "research", label: "Research" },
    { value: "analysis", label: "Analysis" },
    { value: "technical", label: "Technical" },
  ]

  const outputOptions = [
    { value: "brief", label: "Brief Summary", icon: BookOpen },
    { value: "detailed", label: "Detailed Summary", icon: FileText },
    { value: "read_aloud", label: "Read Aloud", icon: Mic },
    { value: "audio", label: "Audio", icon: Music },
  ]

  const handleGenerateClick = () => {
    setShowGeneratorModal(true)
    setIsGenerating(false)
    setGenerationStatus("Waiting for input...")
    setGenerationProgress(0)
    setGeneratorQuery("")
    setGeneratorFilepath("")
    setSelectedFiles([])
    setShowFileSelection(false)
  }

  const handleGenerateAction = () => {
    setIsGenerating(true)
    setGenerationStatus("Uploading files...")
    setGenerationProgress(10)
    
    setTimeout(() => {
        setGenerationStatus("Processing files for indexing...")
        setGenerationProgress(30)
    }, 1000)

    setTimeout(() => {
        setGenerationStatus("Performing RAG search and retrieval...")
        setGenerationProgress(60)
    }, 2500)

    setTimeout(() => {
        setGenerationStatus("Offline LLM summarizing results...")
        setGenerationProgress(85)
    }, 4000)

    setTimeout(() => {
        setGenerationStatus("Summary complete!")
        setGenerationProgress(100)
        setIsGenerating(false)
        setShowGeneratorModal(false)
    }, 5500)
  }

  const handleFileUpload = (files) => {
    const fileArray = Array.from(files)
    const newFiles = fileArray.map((file) => ({
      id: Date.now() + Math.random(),
      name: file.name,
      size: file.size,
      type: file.type,
      file: file,
    }))
    
    newFiles.forEach((file) => {
        addFile({
            name: file.name,
            type: file.type,
            size: file.size,
            timestamp: new Date().toISOString(),
        })
    })

    setSelectedFiles((prev) => [...prev, ...newFiles])
  }

  const toggleFileSelection = (file) => {
    setSelectedFiles((prev) =>
      prev.some((f) => f.id === file.id) ? prev.filter((f) => f.id !== file.id) : [...prev, file],
    )
  }

  const getTypeColor = (type) => {
    switch (type) {
      case "meeting":
        return "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
      case "research":
        return "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400"
      case "analysis":
        return "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
      case "technical":
        return "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400"
      default:
        return "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-400"
    }
  }

  const getConfidenceColor = (confidence) => {
    if (confidence >= 90) return "text-green-600 dark:text-green-400"
    if (confidence >= 80) return "text-yellow-600 dark:text-yellow-400"
    return "text-red-600 dark:text-red-400"
  }

  const stats = {
    total: filteredSummaries.length,
    avgConfidence: Math.round(filteredSummaries.reduce((acc, s) => acc + s.confidence, 0) / filteredSummaries.length),
    starred: filteredSummaries.filter((s) => s.starred).length,
    recent: filteredSummaries.filter((s) => {
      const daysDiff = (new Date() - new Date(s.createdAt)) / (1000 * 60 * 60 * 24)
      return daysDiff <= 7
    }).length,
  }

  return (
    <div className="space-y-8 min-h-screen  p-8 sm:p-12">
      {/* Header */}
      <div className="flex items-center justify-between max-w-6xl mx-auto">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-stone-50">AI Summaries</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">AI-generated summaries of your documents and content</p>
        </div>
        <button
          onClick={handleGenerateClick}
          className="bg-gray-900 dark:bg-stone-50 text-white dark:text-gray-900 px-8 py-3 rounded-2xl hover:bg-gray-800 dark:hover:bg-gray-200 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center space-x-2"
        >
          <Sparkles className="w-5 h-5" />
          <span>Generate Summary</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Summaries</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-stone-50">{stats.total}</p>
            </div>
            <FileText className="w-8 h-8 text-indigo-500" />
          </div>
        </div>
        <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Avg Confidence</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-stone-50">{stats.avgConfidence}%</p>
            </div>
            <Brain className="w-8 h-8 text-purple-500" />
          </div>
        </div>
        <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Starred</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-stone-50">{stats.starred}</p>
            </div>
            <Star className="w-8 h-8 text-yellow-500" />
          </div>
        </div>
        <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">This Week</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-stone-50">{stats.recent}</p>
            </div>
            <Calendar className="w-8 h-8 text-green-500" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between max-w-6xl mx-auto space-y-4 sm:space-y-0">
        <div className="relative w-full sm:w-auto">
          <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search summaries..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full sm:w-64 bg-gray-100 dark:bg-neutral-900 text-gray-900 dark:text-stone-50 placeholder-gray-500 dark:placeholder-gray-400 rounded-xl px-4 py-3 pl-10 focus:outline-none focus:ring-2 focus:ring-gray-300 dark:focus:ring-zinc-600 transition-all duration-200"
          />
        </div>
        <div className="w-full sm:w-auto">
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)} className="w-full sm:w-auto bg-gray-100 dark:bg-neutral-900 text-gray-900 dark:text-stone-50 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-300 dark:focus:ring-zinc-600 transition-all duration-200">
            {summaryTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Summaries Grid */}
      <div className="flex-1 overflow-hidden max-w-6xl mx-auto">
        {filteredSummaries.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center space-y-4 py-24">
              <Sparkles className="w-16 h-16 text-gray-400 mx-auto" />
              <h3 className="text-xl font-medium text-gray-900 dark:text-stone-50">No summaries found</h3>
              <p className="text-gray-600 dark:text-gray-400">
                {searchQuery ? "Try adjusting your search terms" : "Generate your first AI summary to get started"}
              </p>
            </div>
          </div>
        ) : (
          <div className="h-full overflow-y-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSummaries.map((summary) => (
              <div
                key={summary.id}
                className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
                onClick={() => setSelectedSummary(summary)}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(summary.type)}`}>
                      {summary.type}
                    </span>
                    <span className={`text-xs font-medium ${getConfidenceColor(summary.confidence)}`}>
                      {summary.confidence}%
                    </span>
                  </div>
                  <button className="p-1 hover:bg-gray-100 dark:hover:bg-neutral-900 rounded-full transition-colors">
                    <Star
                      className={`w-5 h-5 ${summary.starred ? "text-yellow-500 fill-current" : "text-gray-400"}`}
                    />
                  </button>
                </div>
                <h3 className="font-semibold text-xl text-gray-900 dark:text-stone-50 mb-2 line-clamp-2">
                  {summary.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 line-clamp-1">Source: {summary.sourceFile}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3 mb-4">{summary.summary}</p>
                <div className="space-y-2 mb-4">
                  <h4 className="text-xs font-medium text-gray-700 dark:text-gray-300">Key Points:</h4>
                  <ul className="space-y-1">
                    {summary.keyPoints.slice(0, 3).map((point, index) => (
                      <li key={index} className="text-xs text-gray-600 dark:text-gray-400 flex items-start">
                        <span className="w-1 h-1 bg-indigo-500 rounded-full mt-2 mr-2 flex-shrink-0" />
                        <span className="line-clamp-1">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-zinc-700">
                  <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
                    <Calendar className="w-3 h-3" />
                    <span>{formatRelativeTime(summary.createdAt)}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    {summary.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-gray-100 dark:bg-neutral-900 text-xs text-gray-600 dark:text-gray-400 rounded-xl"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Summary Detail Modal */}
      {selectedSummary && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-2xl w-full max-w-4xl mx-auto max-h-[90vh] overflow-hidden flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-zinc-700">
              <div className="flex items-center space-x-3">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(selectedSummary.type)}`}>
                  {selectedSummary.type}
                </span>
                <span className={`text-sm font-medium ${getConfidenceColor(selectedSummary.confidence)}`}>
                  {selectedSummary.confidence}% confidence
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-2 hover:bg-gray-100 dark:hover:bg-neutral-900 rounded-full transition-colors" title="Download Summary">
                  <Download className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </button>
                <button
                  onClick={() => setSelectedSummary(null)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-neutral-900 rounded-full transition-colors text-gray-600 dark:text-gray-400"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 overflow-y-auto space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-stone-50 mb-2">{selectedSummary.title}</h2>
                <p className="text-gray-600 dark:text-gray-400">Source: {selectedSummary.sourceFile}</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-stone-50 mb-3">Summary</h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{selectedSummary.summary}</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-stone-50 mb-3">Key Points</h3>
                <ul className="space-y-2">
                  {selectedSummary.keyPoints.map((point, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <span className="w-2 h-2 bg-indigo-500 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-gray-700 dark:text-gray-300">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-stone-50">Citations</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {selectedSummary.citations.map((citation, index) => (
                    <div key={index} className="p-4 bg-gray-100 dark:bg-neutral-900 rounded-xl space-y-2">
                      <p className="font-medium text-sm text-gray-900 dark:text-stone-50 truncate">
                        {citation.file}
                      </p>
                      <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                        {citation.page && (
                          <span className="flex items-center space-x-1">
                            <BookOpen className="w-3 h-3" />
                            <span>Page {citation.page}</span>
                          </span>
                        )}
                        {citation.timestamp && (
                          <span className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{citation.timestamp}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-200 dark:border-zinc-700">
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>Created {formatRelativeTime(selectedSummary.createdAt)}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Tag className="w-4 h-4" />
                  <span>{selectedSummary.tags.join(", ")}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Generation Modal */}
      {showGeneratorModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-2xl w-full max-w-2xl mx-auto p-8 space-y-6 max-h-[95vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-stone-50">Generate Summary</h3>
              <button
                onClick={() => setShowGeneratorModal(false)}
                className="p-2 rounded-full text-gray-400 hover:bg-gray-100 dark:hover:bg-neutral-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {isGenerating ? (
                <div className="text-center space-y-4 py-8">
                  <Loader2 className="w-12 h-12 text-gray-600 dark:text-gray-400 animate-spin mx-auto" />
                  <p className="text-lg font-medium text-gray-900 dark:text-stone-50">Generating...</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{generationStatus}</p>
                  <div className="w-full bg-gray-200 dark:bg-neutral-900 rounded-full h-2 mt-4">
                    <div
                      className="bg-gray-900 dark:bg-stone-50 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${generationProgress}%` }}
                    />
                  </div>
                </div>
            ) : (
                <>
                    <p className="text-gray-600 dark:text-gray-400">
                        Choose your files and customize the output format for your new AI summary.
                    </p>
                    <div className="space-y-4">
                        <div className="bg-gray-100 dark:bg-neutral-900 rounded-xl p-4 space-y-2">
                            <h4 className="font-semibold text-gray-900 dark:text-stone-50">
                                1. Select Files
                            </h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                Choose from your indexed files or upload a new file.
                            </p>
                            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                                <button
                                    onClick={() => fileInputRef.current.click()}
                                    className="flex items-center justify-center space-x-2 px-4 py-2 bg-white dark:bg-zinc-800 text-gray-900 dark:text-stone-50 rounded-xl shadow-sm hover:bg-gray-50 dark:hover:bg-zinc-700 transition-colors"
                                >
                                    <Upload className="w-4 h-4" />
                                    <span>Upload File</span>
                                </button>
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={(e) => handleFileUpload(e.target.files)}
                                    className="hidden"
                                    multiple
                                />
                                <button
                                    onClick={() => setShowFileSelection(!showFileSelection)}
                                    className="flex items-center justify-center space-x-2 px-4 py-2 bg-white dark:bg-zinc-800 text-gray-900 dark:text-stone-50 rounded-xl shadow-sm hover:bg-gray-50 dark:hover:bg-zinc-700 transition-colors"
                                >
                                    <FolderOpen className="w-4 h-4" />
                                    <span>Browse Indexed Files ({selectedFiles.length})</span>
                                </button>
                            </div>
                            {showFileSelection && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4 rounded-xl mt-4 bg-gray-50 dark:bg-neutral-900 max-h-40 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 dark:scrollbar-thumb-neutral-600 scrollbar-track-transparent">
                                    {indexedFiles.length > 0 ? (
                                        indexedFiles.map((file) => (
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
                                                    <FileText className="w-4 h-4 text-gray-500 dark:text-gray-400" />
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
                        
                        <div className="bg-gray-100 dark:bg-neutral-900 rounded-xl p-4 space-y-2">
                            <h4 className="font-semibold text-gray-900 dark:text-stone-50">
                                2. Enter Your Query
                            </h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                What do you want a summary of?
                            </p>
                            <input
                                type="text"
                                placeholder="e.g., 'Summarize key findings from Q1 reports'"
                                value={generatorQuery}
                                onChange={(e) => setGeneratorQuery(e.target.value)}
                                className="w-full bg-white dark:bg-zinc-800 text-lg placeholder-gray-500 dark:placeholder-gray-400 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-300 dark:focus:ring-zinc-600 transition-all"
                            />
                        </div>

                        <div className="bg-gray-100 dark:bg-neutral-900 rounded-xl p-4 space-y-2">
                            <h4 className="font-semibold text-gray-900 dark:text-stone-50">
                                3. Output Options
                            </h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                Select how you want the summary to be generated.
                            </p>
                            <div className="grid grid-cols-2 gap-4">
                                {outputOptions.map((option) => {
                                    const Icon = option.icon
                                    return (
                                        <button key={option.value} className="flex items-center space-x-2 p-3 bg-white dark:bg-zinc-800 rounded-xl shadow-sm hover:bg-gray-50 dark:hover:bg-zinc-700 transition-colors">
                                            <Icon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                                            <span className="font-medium">{option.label}</span>
                                        </button>
                                    )
                                })}
                            </div>
                        </div>
                    </div>
                    <button
                        onClick={handleGenerateAction}
                        className="bg-gray-900 dark:bg-stone-50 text-white dark:text-gray-900 px-8 py-3 rounded-2xl hover:bg-gray-800 dark:hover:bg-gray-200 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center space-x-2"
                    >
                        <Sparkles className="w-5 h-5" />
                        <span>Generate Summary</span>
                    </button>
                </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}