// Home.jsx

"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { useAppStore } from "../../store/appStore" // Assuming this exists
import { formatRelativeTime } from "../../utils/helpers" // Assumed helper
import Sidebar from "../../components/Sidebar" // Ensure this path is correct

import {
  Search,
  Upload,
  FileText,
  Clock,
  TrendingUp,
  Files,
  Database,
  ImageIcon,
  Video,
  Music,
  Paperclip,
  Sparkles,
  Zap,
  Shield,
  Globe,
  X,
  Cpu,
  HardDrive,
  ChevronDown,
  Loader2,
  ExternalLink,
  Hash,
  BookOpen,
  Mic,
  MicOff,
  Square,
  HardDrive as Local,
  Cloud as CloudIcon,
  Menu,
  MessageSquare, // Added for recommendations
  FilePlus, // Added for recommendations
} from "lucide-react"

// --- NEW MOCK DATA ---

// UPDATED MOCK SEARCH RESULTS (Now focused on common user searches and more entries)
const mockSearchResults = [
  {
    title: "Q4 Sales Presentation Draft",
    content: "A presentation draft covering the Q4 sales performance. Focus on the main takeaways and next steps for the team. Includes charts for regional growth and a summary of client feedback.",
    document: "Q4_Sales_Review.pptx",
    page: null,
    similarity: "0.95",
    index: "doc_sales_001",
    timestamp: "2024-10-01",
    computerLocation: "C:/Users/OfficeUser/Documents/Presentations/Q4_Sales_Review.pptx",
    confidence: 95,
  },
  {
    title: "Photos from Mexico Vacation 2024",
    content: "A folder of high-resolution images from the beach vacation, including the picture of **a man standing behind a BMW car** at the resort entrance and various sunset shots.",
    document: "Mexico_Trip_2024_Album",
    page: null,
    similarity: "0.91",
    index: "folder_media_002",
    timestamp: "2024-09-15",
    computerLocation: "D:/My Photos/Mexico_Trip_2024_Album",
    confidence: 91,
  },
  {
    title: "Sociology 201 Term Paper Outline",
    content: "The outline and initial research notes for the final term paper on social media's impact on political discourse. Includes links to 5 academic sources and rough drafts of the introduction.",
    document: "Term_Paper_Draft.docx",
    page: 4,
    similarity: "0.87",
    index: "doc_study_003",
    timestamp: "2024-09-28",
    computerLocation: "C:/Users/Student/Desktop/Sociology/Term_Paper_Draft.docx",
    confidence: 87,
  },
  {
    title: "Client Meeting Notes - Acme Inc. (09/15)",
    content: "Summary of the kickoff meeting with Acme Inc. Discusses project scope, key deliverables, and contact information for the project lead. Action items are highlighted in green.",
    document: "Acme_Meeting_Notes.pdf",
    page: 2,
    similarity: "0.82",
    index: "doc_client_004",
    timestamp: "2024-09-15",
    computerLocation: "C:/Users/MyName/Downloads/Acme_Meeting_Notes.pdf",
    confidence: 82,
  },
  {
    title: "2025 Annual Marketing Budget Planning",
    content: "Initial draft spreadsheet for the 2025 budget allocation, focusing on shifting funds from print media to digital channels and influencer marketing.",
    document: "2025_Budget_Plan.xlsx",
    page: null,
    similarity: "0.78",
    index: "doc_finance_005",
    timestamp: "2024-09-01",
    computerLocation: "C:/Users/OfficeUser/Documents/Finance/2025_Budget_Plan.xlsx",
    confidence: 78,
  },
  {
    title: "API Endpoint Configuration (config.json)",
    content: "Configuration file for the user authentication API endpoint, detailing rate limiting, token expiration times, and allowed origins for CORS policy.",
    document: "config.json",
    page: null,
    similarity: "0.75",
    index: "code_api_006",
    timestamp: "2024-08-20",
    computerLocation: "C:/Projects/Auth-Service/src/config.json",
    confidence: 75,
  },
  {
    title: "Q1 Team Lunch Photo",
    content: "A photo of the development team at the Q1 lunch event. Shows everyone smiling around a table. (File: team-photo.jpg, Size: 2.34 MB)",
    document: "team-photo.jpg",
    page: null,
    similarity: "0.99",
    index: "img_media_007",
    timestamp: "2024-07-05",
    computerLocation: "C:/Users/MyName/Desktop/Shared/team-photo.jpg",
    confidence: 99,
  },
  {
    title: "Monthly Performance Dashboard Screenshot",
    content: "A screenshot of the main KPI dashboard taken at the end of last month. Shows active users, revenue, and conversion rates for the mobile app.",
    document: "dashboard-screenshot.png",
    page: null,
    similarity: "0.98",
    index: "img_data_008",
    timestamp: "2024-10-02",
    computerLocation: "C:/Users/Sarah/Documents/Reports/dashboard-screenshot.png",
    confidence: 98,
  },
];

// LLM Response Mocks with Image URLs
const mockLLMResponses = {
  // 1. Response for 'dashboard'
  dashboard: {
    summary: (
      <>
        I found the <strong>Monthly Performance Dashboard Screenshot</strong> (dashboard-screenshot.png) 
        which was saved today. It shows the latest figures for active users and conversion rates, 
        indicating a strong performance trend this month.
      </>
    ),
    image: "/dashboard-thumbnail.jpg",
  },

  // 2. Response for 'team photo'
  team_photo: {
    summary: (
      <>
        I located the image <strong>team-photo.jpg</strong> (2.34 MB) from your office folder. 
        It appears to be a group picture of the development team taken during the Q1 lunch.
      </>
    ),
    image: "/team-photo-thumbnail.png",
  },

  // 3. Response for 'bmw' or 'man standing near bmw cars'
  bmw: {
    summary: (
      <>
        Based on your files, I found a collection of photos that match your description. 
        The primary image is located within the <strong>Mexico Vacation 2024</strong> album (folder_media_002) 
        and captures a man in a white shirt standing near a white coloured car. 
        This photo appears to have been taken around the resort's main entrance on September 15th, 2024.
      </>
    ),
    image: "/car.png",
  },

  // 4. Default LLM Response
  default: "I found a number of documents and media files relevant to your query. See the search results below for details.",
};

// NEW MOCK RECOMMENDATIONS DATA
const mockRecommendations = [
  {
    type: 'New File Indexed',
    title: 'New: Project Charter V3.pdf',
    summary: 'The latest version of the Project Charter was indexed this morning. The AI summarization is complete and ready for query.',
    details: 'Project Charter V3.pdf (1.2 MB) | Indexed: 10 mins ago',
    icon: FilePlus,
    color: 'text-green-600 dark:text-green-400',
    bgColor: 'bg-green-50 dark:bg-green-950/50',
  },
  {
    type: 'AI Summary Ready',
    title: 'Summary: Q3 Financial Report',
    summary: 'The AI has completed the executive summary for the Q3 report. Key takeaways: 15% revenue growth and 5% operational cost reduction.',
    details: 'Q3_Report_Final.xlsx | Confidence: 98%',
    icon: MessageSquare,
    color: 'text-indigo-600 dark:text-indigo-400',
    bgColor: 'bg-indigo-50 dark:bg-indigo-950/50',
  },
  {
    type: 'Media Indexed',
    title: 'New: Client Logo Pack (Folder)',
    summary: 'A new folder containing high-res client logos has been indexed. You can now search for "Acme logo transparent PNG".',
    details: 'C:/Clients/Acme/Logos | Indexed: Yesterday',
    icon: ImageIcon,
    color: 'text-amber-600 dark:text-amber-400',
    bgColor: 'bg-amber-50 dark:bg-amber-950/50',
  },
];


// --- END MOCK DATA ---

// --- NEW COMPONENT FOR TYPING EFFECT (Needed for the main H1) ---
// --- NEW COMPONENT FOR TYPING EFFECT (Needed for the main H1) ---
const TypingEffectH1 = ({ words }) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  const word = words[currentWordIndex];

  useEffect(() => {
    let timeout;

    if (isTyping) {
      // Typing effect
      if (displayedText.length < word.length) {
        timeout = setTimeout(() => {
          setDisplayedText(word.slice(0, displayedText.length + 1));
        }, 120); // typing speed
      } else {
        // Word completed → AI pause
        timeout = setTimeout(() => {
          setIsTyping(false); // start deleting after AI pause
        }, 2000); // <-- AI sec break (2 seconds)
      }
    } else {
      // Deleting effect
      if (displayedText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayedText(word.slice(0, displayedText.length - 1));
        }, 60); // deleting speed
      } else {
        // Move to next word after short pause
        timeout = setTimeout(() => {
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
          setIsTyping(true);
        }, 500); // pause before next word
      }
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isTyping, word, words]);

  return (
 <h1 className="text-5xl font-bold bg-clip-text text-transparent
      bg-gradient-to-r from-gray-900 to-gray-300
      dark:from-gray-100 dark:to-gray-500 overflow-hidden whitespace-nowrap">
      NexDesk AI {displayedText}
      <span className="inline-block border-r-4 border-gray-500 dark:border-gray-300 ml-1 h-8 animate-blink"></span>
    </h1>
  );
};
// NOTE: The 'animate-blink' class needs to be defined in your global CSS.
// You can use the Tailwind config or a separate CSS file for this:
/*
@keyframes blink {
    from, to { border-color: transparent }
    50% { border-color: #3b82f6 } // Example color, use your dark/light mode preference
}
.animate-blink {
    animation: blink 0.7s step-end infinite;
}
*/

// --- NEW COMPONENT FOR RECOMMENDATION CARD ---
const RecommendationCard = ({ type, title, summary, details, icon: Icon, color, bgColor }) => {
    return (
        <div className={`p-5 rounded-2xl shadow-lg border border-gray-200 dark:border-zinc-700 ${bgColor} group hover:shadow-xl transition-all duration-300`}>
            <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-2">
                    <Icon className={`w-5 h-5 ${color}`} />
                    <p className={`text-xs font-semibold uppercase ${color}`}>{type}</p>
                </div>
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-stone-50 mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {title}
            </h3>
            <p className="text-gray-700 dark:text-gray-300 text-sm mb-3 leading-relaxed">
                {summary}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 border-t pt-2 border-gray-200 dark:border-zinc-700">
                {details}
            </p>
        </div>
    );
};


export default function Home() {
  
  // Assume these are fetched from your store/context
  const { recentFiles, indexedFiles, notes, tasks, openModal, addFile } = useAppStore() 
  
  const [searchQuery, setSearchQuery] = useState("")
  const [isDragOver, setIsDragOver] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState([])
  const [selectedModel, setSelectedModel] = useState("llama-2-70b")
  const [showModelDropdown, setShowModelDropdown] = useState(false)
  const [isSearching, setIsSearching] = useState(false)
  const [searchResults, setSearchResults] = useState([])
  const [hasSearched, setHasSearched] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [recognition, setRecognition] = useState(null)
  const fileInputRef = useRef(null)

  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  
  // NEW STATE FOR LLM RESPONSE
  const [llmResponse, setLlmResponse] = useState("")
  // NEW STATE FOR LLM IMAGE
  const [llmImage, setLlmImage] = useState("")
  
  // New: Function to reset the homepage state for a new chat
  const handleNewChat = () => {
    setSearchQuery("")
    setIsSearching(false)
    setSearchResults([])
    setHasSearched(false)
    setUploadedFiles([]) // Clear attached files
    setIsSidebarOpen(false) // Collapse sidebar after new chat
    setLlmResponse("") // Reset LLM response
    setLlmImage("") // Reset LLM image
  }

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen)
  }

  const handleHistoryClick = (chatTitle, closeSidebar) => {
    setSearchQuery(chatTitle)
    setSearchResults([])
    setIsSearching(true)
    setHasSearched(true)
    setLlmResponse("") // Clear LLM response immediately
    setLlmImage("") // Clear LLM image immediately
    
    closeSidebar()

    setTimeout(() => {
      setSearchResults(mockSearchResults) 
      
      // Use history title to trigger mock response
      const query = chatTitle.toLowerCase()
      if (query.includes("dashboard") || query.includes("screenshot")) {
        setLlmResponse(mockLLMResponses.dashboard.summary)
        setLlmImage(mockLLMResponses.dashboard.image)
      } else if (query.includes("team photo") || query.includes("team-photo")) {
        setLlmResponse(mockLLMResponses.team_photo.summary)
        setLlmImage(mockLLMResponses.team_photo.image)
      } else if (query.includes("car") || query.includes("man standing near car")) {
        setLlmResponse(mockLLMResponses.bmw.summary)
        setLlmImage(mockLLMResponses.bmw.image)
      } else {
        setLlmResponse(mockLLMResponses.default)
        setLlmImage("")
      }
      
      setIsSearching(false)
    }, 1500)
  }
  
  // --- UPDATED FUNCTION TO HANDLE VIEW SOURCE FOR ELECTRON ---
 const handleViewSource = (filePath) => {
    if (window.electronAPI?.showFileInFolder) {
      console.log("[Renderer] Requesting open:", filePath);
      window.electronAPI.showFileInFolder(filePath);
    } else {
      alert("Cannot open file explorer in browser. Path: " + filePath);
    }
  };
  // --------------------------------------------------------

  // --- (Existing functions for voice input, file upload, drag/drop, search, etc.) ---
  const startVoiceInput = () => {
    if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      const recognition = new SpeechRecognition()

      recognition.continuous = false
      recognition.interimResults = true
      recognition.lang = "en-US"

      recognition.onstart = () => {
        setIsListening(true)
        setSearchQuery("")
      }

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript
        setSearchQuery(transcript)
      }

      recognition.onerror = () => {
        setIsListening(false)
      }

      recognition.onend = () => {
        setIsListening(false)
      }

      recognition.start()
      setRecognition(recognition)
    }
  }

  const stopVoiceInput = () => {
    if (recognition) {
      recognition.stop()
    }
    setIsListening(false)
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

    setUploadedFiles((prev) => [...prev, ...newFiles])

    newFiles.forEach((file) => {
      addFile({
        name: file.name,
        type: file.type,
        size: file.size,
        timestamp: new Date().toISOString(),
      })
    })
  }

  const removeFile = (fileId) => {
    setUploadedFiles((prev) => prev.filter((f) => f.id !== fileId))
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragOver(false)
    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleFileUpload(files)
    }
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsDragOver(false)
    }
  }

  const handleSearch = async () => {
    if (!searchQuery.trim()) return

    setIsSearching(true)
    setHasSearched(true)
    setLlmResponse("") // Clear previous LLM response
    setLlmImage("") // Clear previous LLM image

    // Mock search delay
    setTimeout(() => {
      setSearchResults(mockSearchResults)
      
      const query = searchQuery.toLowerCase()

      // MOCK LLM RESPONSE LOGIC: Check for specific keywords to trigger LLM summary + Image
      if (query.includes("dashboard") || query.includes("screenshot")) {
        setLlmResponse(mockLLMResponses.dashboard.summary)
        setLlmImage(mockLLMResponses.dashboard.image)
      } else if (query.includes("team photo") || query.includes("team-photo")) {
        setLlmResponse(mockLLMResponses.team_photo.summary)
        setLlmImage(mockLLMResponses.team_photo.image)
      } else if (query.includes("car") || query.includes("man standing near  car")) {
        setLlmResponse(mockLLMResponses.bmw.summary)
        setLlmImage(mockLLMResponses.bmw.image)
      } else {
        setLlmResponse(mockLLMResponses.default)
        setLlmImage("")
      }
      
      setIsSearching(false)
    }, 1500)
  }

  const handleClearSearch = () => {
    setSearchQuery("")
    setIsSearching(false)
    setSearchResults([])
    setHasSearched(false)
    setLlmResponse("") // Clear LLM response on exit
    setLlmImage("") // Clear LLM image on exit
  }
  // --- (End of existing functions) ---

  // Removed stats object as it is no longer used
  // const stats = { ... }

  const models = [
    { id: "llama-2-70b", name: "Llama 2 70B", type: "local", icon: HardDrive },
    { id: "llama-2-13b", name: "Llama 2 13B", type: "local", icon: HardDrive },
    { id: "llama-2-7b", name: "Llama 2 7B", type: "local", icon: HardDrive },
    { id: "mistral-7b", name: "Mistral 7B", type: "local", icon: HardDrive },
    { id: "mixtral-8x7b", name: "Mixtral 8x7B", type: "local", icon: HardDrive },
    { id: "codellama-34b", name: "Code Llama 34B", type: "local", icon: Cpu },
    { id: "codellama-13b", name: "Code Llama 13B", type: "local", icon: Cpu },
    { id: "codellama-7b", name: "Code Llama 7B", type: "local", icon: Cpu },
    { id: "vicuna-33b", name: "Vicuna 33B", type: "local", icon: HardDrive },
    { id: "alpaca-7b", name: "Alpaca 7B", type: "local", icon: HardDrive },
    { id: "falcon-40b", name: "Falcon 40B", type: "local", icon: HardDrive },
    { id: "wizard-coder", name: "WizardCoder 15B", type: "local", icon: Cpu },
  ]

  const features = [
    {
      icon: Sparkles,
      title: "AI-Powered RAG Search",
      description: "Search with context across documents using retrieval-augmented generation",
      color: "from-gray-600 to-gray-800",
    },
    {
      icon: Zap,
      title: "Local Models",
      description: "Choose between local privacy with multiple AI models",
      color: "from-gray-500 to-gray-700",
    },
    {
      icon: Shield,
      title: "Vector Database",
      description: "Advanced semantic search with embeddings and similarity matching",
      color: "from-gray-600 to-gray-800",
    },
    {
      icon: Globe,
      title: "Multimedia Support",
      description: "Process documents, images, audio, video with unified search",
      color: "from-gray-500 to-gray-700",
    },
  ]

  const fileTypes = [
    { icon: FileText, label: "Documents", types: "PDF, DOCX, TXT", accept: ".pdf,.doc,.docx,.txt" },
    { icon: ImageIcon, label: "Images", types: "JPG, PNG, SVG", accept: ".jpg,.jpeg,.png,.gif,.svg" },
    { icon: Video, label: "Videos", types: "MP4, AVI, MOV", accept: ".mp4,.avi,.mov,.mkv" },
    { icon: Music, label: "Audio", types: "MP3, WAV, M4A", accept: ".mp3,.wav,.m4a,.flac" },
  ]

  const systemStatus = [
    {
      name: "Indexing Service",
      status: "Active",
      icon: Square,
      color: "bg-green-500",
      description: "System is actively indexing new files.",
    },
    {
      name: "Vector Database",
      status: "Connected",
      icon: Database,
      color: "bg-green-500",
      description: "The vector database is online and ready for queries.",
    },
    {
      name: "AI Processing",
      status: "Processing",
      icon: Cpu,
      color: "bg-yellow-500",
      description: "AI models are currently processing queued tasks.",
    },
    {
      name: "Storage",
      status: "78% Used",
      icon: HardDrive,
      color: "bg-green-500",
      description: "Overall storage capacity is healthy.",
    },
    {
      name: "Search API",
      status: "Operational",
      icon: Search,
      color: "bg-green-500",
      description: "The search API is responding to queries normally.",
    },
    {
      name: "User Authentication",
      status: "Operational",
      icon: Shield,
      color: "bg-green-500",
      description: "User authentication service is fully functional.",
    },
  ]

  return (
    <>
      <Sidebar
        isOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        handleChatClick={handleHistoryClick}
        handleNewChat={handleNewChat} // Passed new reset function
      />

      {/* CLOSED SIDEBAR TOGGLE ICON (Top Left) */}
      {!isSidebarOpen && (
        <button
          onClick={toggleSidebar}
          className="fixed left-4 p-3 z-50 rounded-xl bg-white dark:bg-zinc-800 shadow-lg border border-gray-200 dark:border-zinc-700 transition-all hover:scale-105"
          title="Open Chat History"
        >
          <Menu className="w-6 h-6 text-gray-900 dark:text-stone-50" />
        </button>
      )}

      {/* MAIN CONTENT WRAPPER - Added pt-20 for top space (Anar) */}
      <div
        className={`space-y-8 min-h-screen p-8 sm:p-12 transition-all duration-300 ease-in-out ${
          isSidebarOpen ? "ml-64" : "ml-0"
        } pt-20`} // Added pt-20 to push content down
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        {isDragOver && (
          <div className="fixed inset-0 bg-gradient-to-br from-gray-500/20 to-gray-700/20 dark:from-gray-400/20 dark:to-gray-600/20 backdrop-blur-md z-50 flex items-center justify-center">
            <div className="bg-white/90 dark:bg-neutral-800/90 backdrop-blur-sm rounded-3xl p-16 shadow-2xl max-w-lg text-center transform scale-105 transition-transform animate-pulse">
              <div className="w-24 h-24 bg-gradient-to-br from-gray-600 to-gray-800 dark:from-gray-400 dark:to-gray-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg animate-bounce">
                <Upload className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-stone-50 mb-4">Drop files here</h3>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-2">
                Support for documents, images, audio, video and more
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                AI will automatically process and index your files
              </p>
            </div>
          </div>
        )}

        {isListening && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
            <div className="bg-white dark:bg-neutral-800 rounded-3xl p-8 shadow-2xl max-w-xl text-center relative">
              <button
                onClick={stopVoiceInput}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="relative w-40 h-40 mx-auto mb-8">
                <div className="absolute inset-0 rounded-full bg-red-100 dark:bg-red-900/20 animate-ping"></div>
                <div className="absolute inset-4 rounded-full bg-red-200 dark:bg-red-900/30 animate-pulse"></div>
                <div className="absolute inset-8 rounded-full bg-red-500/80 dark:bg-red-500/50 flex items-center justify-center">
                  <Mic className="w-12 h-12 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-stone-50 mb-2">Listening...</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">Speak clearly into the microphone.</p>
              <div className="mt-4 p-4 bg-gray-100 dark:bg-neutral-900 rounded-xl text-left">
                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Transcript:</p>
                <p className="text-gray-900 dark:text-stone-50">{searchQuery || "..."}</p>
              </div>
            </div>
          </div>
        )}

        <div className="text-center space-y-6"> {/* Removed redundant pt-8 here */}
          {/* REPLACED H1 WITH TYPING EFFECT COMPONENT */}
          <TypingEffectH1 
              words={["RAG Companion", "Local Search", " Assistant", "Multimedia Indexer"]} 
          />

          <p className="text-base md:text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto text-center font-medium leading-relaxed">
            Upload files and search your documents locally — fast, secure, and offline. Ask anything in natural language.{" "}
            <span className="text-lg md:text-xl font-bold text-gray-900 dark:text-indigo-400">Powered by RAG</span>
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6 ">
          <div className="relative z-20">
            <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl border-2 border-gray-200 dark:border-zinc-700">
              <div className="p-4 relative">
                <div className="relative z-30">
                  <button
                    onClick={() => setShowModelDropdown(!showModelDropdown)}
                    className="flex items-center space-x-3 px-4 py-2 text-sm bg-gray-100 dark:bg-neutral-900 rounded-xl hover:bg-gray-200 dark:hover:bg-neutral-800 transition-all duration-200 shadow-sm"
                  >
                    {(() => {
                      const model = models.find((m) => m.id === selectedModel)
                      const Icon = model?.type === "local" ? Local : CloudIcon
                      return (
                        <>
                          <Icon className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                          <span className="font-medium text-gray-900 dark:text-stone-50">
                            {model?.name || "Select Model"}
                          </span>
                          <ChevronDown className="w-4 h-4 opacity-60 text-gray-600 dark:text-gray-400" />
                        </>
                      )
                    })()}
                  </button>
                  {showModelDropdown && (
                    <div className="absolute bottom-full left-0 mb-2 w-80 bg-white dark:bg-neutral-800 rounded-2xl shadow-2xl z-50 backdrop-blur-sm border border-gray-200 dark:border-zinc-700 max-h-40 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 dark:scrollbar-thumb-neutral-600 scrollbar-track-transparent">
                      <div className="p-3">
                        <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 px-3 py-2 uppercase tracking-wider">
                          Local Models
                        </div>
                        {models.map((model) => {
                          const Icon = model.icon
                          return (
                            <button
                              key={model.id}
                              onClick={() => {
                                setSelectedModel(model.id)
                                setShowModelDropdown(false)
                              }}
                              className="w-full flex items-center space-x-3 px-3 py-3 text-sm hover:bg-gray-50 dark:hover:bg-zinc-900 rounded-xl transition-all duration-200"
                            >
                              <Icon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                              <span className="font-medium text-gray-900 dark:text-stone-50">{model.name}</span>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between p-4">
                <div className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-neutral-900 px-3 py-1 rounded-full">
                  {uploadedFiles.length > 0 &&
                    `${uploadedFiles.length} file${uploadedFiles.length > 1 ? "s" : ""} attached`}
                </div>
              </div>

              {uploadedFiles.length > 0 && (
                <div className="p-4 bg-gray-50 dark:bg-neutral-900">
                  <div className="flex flex-wrap gap-3">
                    {uploadedFiles.map((file) => (
                      <div
                        key={file.id}
                        className="flex items-center space-x-3 bg-white dark:bg-zinc-800 rounded-2xl px-4 py-3 text-sm shadow-sm hover:shadow-md transition-all duration-200"
                      >
                        <div className="w-8 h-8 bg-gray-100 dark:bg-zinc-900 rounded-lg flex items-center justify-center">
                          <FileText className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-900 dark:text-stone-50 truncate max-w-32">{file.name}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {(file.size / 1024).toFixed(1)} KB
                          </p>
                        </div>
                        <button
                          onClick={() => removeFile(file.id)}
                          className="w-6 h-6 bg-gray-100 dark:bg-neutral-900 hover:bg-red-100 dark:hover:bg-red-500 rounded-full flex items-center justify-center transition-colors group"
                        >
                          <X className="w-3 h-3 text-gray-400 group-hover:text-red-600 dark:group-hover:text-red-300" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center p-6 border-t border-gray-100 dark:border-zinc-700">
                <div className="w-8 h-8 bg-gray-900 dark:bg-stone-50 rounded-xl flex items-center justify-center mr-4 shadow-sm">
                  <Search className="w-4 h-4 text-white dark:text-gray-900" />
                </div>
                <input
                  type="text"
                  placeholder="Ask anything about your documents, or search across your knowledge base..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 bg-white dark:bg-zinc-800 text-lg placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none text-gray-900 dark:text-stone-50 border-b-2 border-gray-300 dark:border-zinc-700 focus:border-gray-500 dark:focus:border-zinc-500 transition-colors pb-1"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSearch()
                    }
                  }}
                />
                <div className="flex items-center space-x-3 ml-4">
                  <button
                    onClick={isListening ? stopVoiceInput : startVoiceInput}
                    className={`p-3 rounded-xl transition-all duration-200 group ${
                      isListening
                        ? "bg-red-100 dark:bg-red-900/20 animate-pulse"
                        : "hover:bg-gray-100 dark:hover:bg-neutral-900"
                    }`}
                    title={isListening ? "Stop listening" : "Voice input"}
                  >
                    {isListening ? (
                      <MicOff className="w-5 h-5 text-red-600 dark:text-red-400" />
                    ) : (
                      <Mic className="w-5 h-5 text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-400 transition-colors" />
                    )}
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
                    className="bg-gray-900 dark:bg-stone-50 text-white dark:text-gray-900 px-8 py-3 rounded-2xl hover:bg-gray-800 dark:hover:bg-gray-200 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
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
            </div>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              className="hidden"
              onChange={(e) => handleFileUpload(e.target.files)}
              accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png,.gif,.svg,.mp4,.avi,.mov,.mkv,.mp3,.wav,.m4a,.flac"
            />
          </div>

          {(isSearching || hasSearched) && (
            <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl overflow-hidden">
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-stone-50">Search Results</h3>
                  <button
                    onClick={handleClearSearch}
                    className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
                  >
                    <X className="w-4 h-4" />
                    <span>Exit</span>
                  </button>
                </div>
                {isSearching && (
                  <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mt-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Processing your query...</span>
                  </div>
                )}
                {searchQuery && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    Searching for: <span className="font-medium text-gray-900 dark:text-stone-50">"{searchQuery}"</span>
                  </p>
                )}
              </div>
              
              {/* NEW LLM RESPONSE SECTION (LLM Chat Summary with Conditional Image) */}
              {llmResponse && (
                <div className="p-6 pt-0 border-b border-gray-100 dark:border-zinc-700">
                  <div className="bg-indigo-50 dark:bg-indigo-950/50 p-5 rounded-2xl border border-indigo-100 dark:border-indigo-900 shadow-inner">
                    <h4 className="flex items-center space-x-2 text-indigo-700 dark:text-indigo-300 text-base font-semibold mb-2">
                      <Sparkles className="w-5 h-5" />
                      <span>AI Summary</span>
                    </h4>
                    <div className="flex flex-col md:flex-row gap-4">
                      {llmImage && (
                        <div className="w-full md:w-1/3 flex-shrink-0">
                           {/* NOTE: Using placeholder images for demonstration */}
                           <img 
                              src={llmImage} 
                              alt="Relevant search image" 
                              className="w-full h-auto rounded-xl object-cover border border-gray-200 dark:border-zinc-700" 
                           />
                        </div>
                      )}
                      <p className={`text-gray-800 dark:text-gray-200 leading-relaxed whitespace-pre-wrap ${llmImage ? 'md:w-2/3' : 'w-full'}`}>
                        {llmResponse}
                      </p>
                    </div>
                  </div>
                </div>
              )}
              {/* END NEW LLM RESPONSE SECTION */}

              <div className="p-6">
                {isSearching ? (
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="animate-pulse">
                        <div className="h-4 bg-gray-200 dark:bg-neutral-700 rounded w-3/4 mb-2"></div>
                        <div className="h-3 bg-gray-200 dark:bg-neutral-700 rounded w-1/2 mb-2"></div>
                        <div className="h-3 bg-gray-200 dark:bg-neutral-700 rounded w-2/3"></div>
                      </div>
                    ))}
                  </div>
                ) : searchResults.length > 0 ? (
                  <div className="space-y-6">
                    {/* File Results Header */}
                    <h4 className="text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider border-b border-dashed pb-2">
                      Retrieved Documents ({searchResults.length})
                    </h4>

                    {searchResults.map((result, index) => (
                      <div
                        key={index}
                        className="border-l-4 border-gray-600 dark:border-gray-400 pl-4 hover:bg-gray-50 dark:hover:bg-neutral-900 rounded-r-lg p-4 transition-colors"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-semibold text-gray-900 dark:text-stone-50 text-lg">{result.title}</h4>
                          <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
                            <div className="flex items-center space-x-1">
                              <Hash className="w-3 h-3" />
                              <span>Score: {result.similarity}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <BookOpen className="w-3 h-3" />
                              <span>Index: {result.index}</span>
                            </div>
                          </div>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300 mb-3 leading-relaxed">{result.content}</p>
                        <div className="flex items-center justify-between flex-wrap gap-2">
                          <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                            <span className="flex items-center space-x-1">
                              <FileText className="w-4 h-4" />
                              <span>{result.document}</span>
                            </span>
                            {/* Conditional Page Display */}
                            {result.page && <span>Page {result.page}</span>}
                            <span>{result.timestamp}</span>
                            <span className="truncate max-w-sm">{result.computerLocation}</span>
                          </div>
                          {/* THE UPDATED BUTTON CALLS THE NEW FUNCTION */}
                          <button 
                            onClick={() => handleViewSource(result.computerLocation)}
                            className="flex items-center space-x-1 text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 text-sm font-medium transition-colors"
                          >
                            <ExternalLink className="w-4 h-4" />
                            <span>View Source</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500 dark:text-gray-400">No results found for your query.</p>
                    <p className="text-sm text-gray-400 dark:text-gray-500 mt-2">
                      Try different keywords or check your spelling.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 ">
            {fileTypes.map((type, index) => {
              const Icon = type.icon
              return (
                <button
                  key={index}
                  onClick={() => {
                    const input = document.createElement("input")
                    input.type = "file"
                    input.multiple = true
                    input.accept = type.accept
                    input.onchange = (e) => handleFileUpload(e.target.files)
                    input.click()
                  }}
                  className="p-4 bg-gray-50 dark:bg-neutral-800 rounded-xl hover:bg-gray-100 dark:hover:bg-neutral-900 transition-colors group"
                >
                  <Icon className="w-8 h-8 text-gray-600 dark:text-gray-400 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                  <p className="font-medium text-gray-900 dark:text-stone-50 text-sm">{type.label}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{type.types}</p>
                </button>
              )
            })}
          </div>
        </div>

        {!hasSearched && (
          <>
            <div className="max-w-6xl mx-auto">
              <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-stone-50 mb-8">
                Advanced AI Features
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {features.map((feature, index) => {
                  const Icon = feature.icon
                  return (
                    <div
                      key={index}
                      className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl p-6 hover:shadow-2xl transition-all duration-300 group"
                    >
                      <div
                        className={`w-12 h-12 rounded-xl bg-gray-900 dark:bg-stone-50 p-3 mb-4 group-hover:scale-110 transition-transform`}
                      >
                        <Icon className="w-6 h-6 text-white dark:text-gray-900" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-stone-50 mb-2">{feature.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  )
                })}
              </div>
            </div>
            
            {/* NEW PERSONALIZED RECOMMENDATIONS SECTION */}
            <div className="max-w-6xl mx-auto">
              <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-stone-50 mb-8">
                Personalized Recommendations
              </h2>
              <div className="grid lg:grid-cols-3 gap-6">
                {mockRecommendations.map((rec, index) => (
                    <RecommendationCard 
                        key={index}
                        type={rec.type}
                        title={rec.title}
                        summary={rec.summary}
                        details={rec.details}
                        icon={rec.icon}
                        color={rec.color}
                        bgColor={rec.bgColor}
                    />
                ))}
              </div>
            </div>
            {/* END NEW PERSONALIZED RECOMMENDATIONS SECTION */}

            <div className="grid lg:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl p-6 border border-gray-200 dark:border-zinc-700">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-stone-50">Recent Files</h2>
                  <button className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300">
                    View All
                  </button>
                </div>
                <div className="space-y-3">
                  {(recentFiles?.length > 0 ? recentFiles : mockRecentFiles).slice(0, 5).map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-4 p-3 hover:bg-gray-50 dark:hover:bg-neutral-900 rounded-xl transition-colors"
                    >
                      <div className="w-10 h-10 bg-gray-100 dark:bg-zinc-900 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-stone-50 truncate">{file.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          {new Date(file.timestamp).toLocaleString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                      <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl p-6 border border-gray-200 dark:border-zinc-700">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-stone-50 mb-4">System Status</h2>
                <div className="space-y-4">
                  {systemStatus.map((statusItem, index) => {
                    const Icon = statusItem.icon
                    return (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-gray-50 dark:bg-neutral-900 rounded-lg"
                      >
                        <div className="flex items-center space-x-3">
                          <div
                            className={`w-3 h-3 ${statusItem.color} rounded-full ${
                              statusItem.status === "Processing" || statusItem.status === "Active" ? "animate-pulse" : ""
                            }`}
                          />
                          <span className="text-sm text-gray-700 dark:text-gray-300">{statusItem.name}</span>
                        </div>
                        <span className={`text-xs ${statusItem.color.replace("bg-", "text-")} font-semibold`}>
                          {statusItem.status}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  )
}


const mockRecentFiles = [
  { name: "Project Proposal.pdf", timestamp: "2024-01-15T10:30:00Z" },
  { name: "Meeting Notes.docx", timestamp: "2024-01-14T14:20:00Z" },
  { name: "Dashboard Screenshot.png", timestamp: "2024-01-13T09:15:00Z" },
  { name: "Audio Recording.mp3", timestamp: "2024-01-12T16:45:00Z" },
  { name: "Presentation.pptx", timestamp: "2024-01-11T11:30:00Z" },
]