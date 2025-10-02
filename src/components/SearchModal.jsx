"use client"

import { useState, useEffect, useRef } from "react"
import { useAppStore } from "../store/appStore"
import { Search, X, File, Clock, ExternalLink, Hash, Quote, FileText, Database } from "lucide-react"
import { formatRelativeTime } from "../utils/helpers"

export default function SearchModal() {
  const { closeModal, searchQuery, setSearchQuery, recentFiles, addHistoryEntry } = useAppStore()
  const [results, setResults] = useState([])
  const [isSearching, setIsSearching] = useState(false)
  const inputRef = useRef(null)

  const mockRAGResults = [
    {
      id: 1,
      title: "Project Timeline and Deliverables",
      type: "document",
      path: "/Documents/Projects/Project Proposal.pdf",
      snippet:
        "The project timeline spans 6 months with key deliverables including system architecture, database design, and user interface implementation. Phase 1 focuses on requirements gathering and technical specifications.",
      lastModified: "2024-01-15T10:30:00Z",
      relevanceScore: 0.95,
      citations: [
        { page: 3, text: "Phase 1: Requirements gathering (Weeks 1-2)" },
        { page: 5, text: "Database design specifications (Week 4)" },
        { page: 8, text: "User interface mockups and prototypes (Week 6)" },
      ],
      documentIndex: "doc_001",
      vectorSimilarity: 0.89,
    },
    {
      id: 2,
      title: "Team Meeting Action Items",
      type: "document",
      path: "/Documents/Notes/Meeting Notes.docx",
      snippet:
        "Action items from the quarterly review meeting include updating the project roadmap, assigning new team members to critical tasks, and scheduling follow-up sessions with stakeholders.",
      lastModified: "2024-01-14T14:20:00Z",
      relevanceScore: 0.87,
      citations: [
        { page: 1, text: "Update project roadmap by end of week" },
        { page: 2, text: "Assign Sarah to database optimization task" },
        { page: 2, text: "Schedule stakeholder meeting for next Tuesday" },
      ],
      documentIndex: "doc_002",
      vectorSimilarity: 0.82,
    },
    {
      id: 3,
      title: "Dashboard Analytics Overview",
      type: "image",
      path: "/Images/Screenshots/Dashboard Screenshot.png",
      snippet:
        "Dashboard showing key performance metrics including user engagement rates, system performance indicators, and revenue tracking. Notable spike in user activity during Q4 2023.",
      lastModified: "2024-01-13T09:15:00Z",
      relevanceScore: 0.78,
      citations: [
        { section: "metrics", text: "User engagement: 87% increase" },
        { section: "performance", text: "System uptime: 99.9%" },
        { section: "revenue", text: "Q4 revenue: $2.3M (+15%)" },
      ],
      documentIndex: "img_001",
      vectorSimilarity: 0.75,
    },
    {
      id: 4,
      title: "Technical Architecture Documentation",
      type: "document",
      path: "/Documents/Technical/Architecture.pdf",
      snippet:
        "Comprehensive system architecture including microservices design, database schema, API endpoints, and security protocols. Covers scalability considerations and deployment strategies.",
      lastModified: "2024-01-12T16:30:00Z",
      relevanceScore: 0.85,
      citations: [
        { page: 12, text: "Microservices communication via REST APIs" },
        { page: 18, text: "PostgreSQL with Redis caching layer" },
        { page: 24, text: "JWT authentication with refresh tokens" },
      ],
      documentIndex: "doc_003",
      vectorSimilarity: 0.88,
    },
  ]

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    if (searchQuery.length > 0) {
      setIsSearching(true)
      const timer = setTimeout(() => {
        const filteredResults = mockRAGResults.filter(
          (item) =>
            item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.snippet.toLowerCase().includes(searchQuery.toLowerCase()),
        )
        setResults(filteredResults.length > 0 ? filteredResults : mockRAGResults)
        setIsSearching(false)
      }, 800)
      return () => clearTimeout(timer)
    } else {
      setResults([])
    }
  }, [searchQuery])

  const handleResultClick = (result) => {
    addHistoryEntry({
      type: "search",
      query: searchQuery,
      result: result.title,
    })
    closeModal()
  }

  const handleClose = () => {
    setSearchQuery("")
    closeModal()
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-start justify-center pt-16 z-50 p-4">
      <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-2xl w-full max-w-4xl max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center p-6 border-b border-gray-200 dark:border-zinc-700">
          <Search className="w-5 h-5 text-gray-400 mr-3" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search across your knowledge base with AI..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 bg-transparent text-lg text-gray-900 dark:text-stone-50 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none"
          />
          <button onClick={handleClose} className="ml-3 p-2 hover:bg-gray-100 dark:hover:bg-neutral-900 rounded-xl transition-colors">
            <X className="w-4 h-4 text-gray-400" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {isSearching ? (
            <div className="p-12 text-center">
              <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400 mb-2">Searching knowledge base...</p>
              <p className="text-sm text-gray-500 dark:text-gray-500">Using vector similarity and semantic search</p>
            </div>
          ) : searchQuery.length === 0 ? (
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-stone-50 mb-4">Recent Files</h3>
              <div className="grid gap-3">
                {recentFiles.slice(0, 6).map((file, index) => (
                  <button
                    key={index}
                    onClick={() => handleResultClick(file)}
                    className="flex items-center space-x-4 p-4 hover:bg-gray-100 dark:hover:bg-neutral-900 rounded-xl text-left transition-colors border border-gray-200 dark:border-zinc-700"
                  >
                    <FileText className="w-5 h-5 text-gray-400" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 dark:text-stone-50 truncate">{file.name}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{file.path}</p>
                    </div>
                    <Clock className="w-4 h-4 text-gray-400" />
                  </button>
                ))}
              </div>
            </div>
          ) : results.length > 0 ? (
            <div className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-stone-50">
                  {`Search Results (${results.length})`}
                </h3>
                <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                    <Database className="w-4 h-4" />
                    <span>Powered by RAG + Vector DB</span>
                </div>
              </div>

              {results.map((result) => (
                <div
                  key={result.id}
                  className="bg-gray-50 dark:bg-neutral-900 rounded-2xl p-6 hover:shadow-lg transition-all duration-200"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <File className="w-5 h-5 text-indigo-500" />
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-stone-50">{result.title}</h4>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{result.path}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                      <div className="flex items-center space-x-1">
                        <Hash className="w-3 h-3" />
                        <span>{result.documentIndex}</span>
                      </div>
                      <div className="bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-2 py-1 rounded">
                        {Math.round(result.relevanceScore * 100)}% match
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">{result.snippet}</p>

                  {/* Citations */}
                  <div className="space-y-2 mb-4">
                    <h5 className="text-sm font-medium text-gray-900 dark:text-stone-50 flex items-center">
                      <Quote className="w-4 h-4 mr-1" />
                      Citations
                    </h5>
                    <div className="space-y-1">
                      {result.citations.map((citation, idx) => (
                        <div key={idx} className="flex items-start space-x-2 text-sm">
                          <span className="text-indigo-600 dark:text-indigo-400 font-mono text-xs bg-indigo-50 dark:bg-indigo-900/20 px-1.5 py-0.5 rounded">
                            {citation.page ? `p.${citation.page}` : citation.section}
                          </span>
                          <span className="text-gray-600 dark:text-gray-400 italic">"{citation.text}"</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                      <span>Vector similarity: {result.vectorSimilarity}</span>
                      <span>Modified {formatRelativeTime(result.lastModified)}</span>
                    </div>
                    <button
                      onClick={() => handleResultClick(result)}
                      className="flex items-center space-x-1 text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
                    >
                      <span>Open document</span>
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center">
              <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400">No results found for your query.</p>
              <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
                Try different keywords or check your spelling.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200 dark:border-zinc-700 text-xs text-gray-500 dark:text-gray-400 flex items-center justify-between bg-gray-50 dark:bg-zinc-800/50">
          <div className="flex items-center space-x-4">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>Esc Close</span>
          </div>
          <div className="flex items-center space-x-4">
            {results.length > 0 && <span>{results.length} results</span>}
            <span>Powered by RAG + Vector DB</span>
          </div>
        </div>
      </div>
    </div>
  )
}