import { create } from "zustand"
import { persist } from "zustand/middleware"

export const useAppStore = create(
  persist(
    (set, get) => ({
      // Theme state
      theme: "light",
      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === "light" ? "dark" : "light",
        })),

      // Setup wizard state
      isSetupComplete: false,
      setupStep: 0,
      setupData: {
        indexPath: "",
        storageOption: "sqlite",
        autoIndexing: true,
        fileTypes: ["pdf", "docx", "images", "audio", "video"],
        vectorDB: "chroma",
        termsAccepted: false,
      },
      setSetupStep: (step) => set({ setupStep: step }),
      updateSetupData: (data) =>
        set((state) => ({
          setupData: { ...state.setupData, ...data },
        })),
      completeSetup: () => set({ isSetupComplete: true }),
      setSetupComplete: (complete) => set({ isSetupComplete: complete }),

      // Indexing state
      indexingStatus: "idle", // idle, indexing, paused, completed, error
      indexingProgress: 0,
      currentIndexingFile: "",
      indexedFilesCount: 0,
      totalFilesToIndex: 0,
      indexingETA: "",
      startIndexing: () => set({ indexingStatus: "indexing" }),
      pauseIndexing: () => set({ indexingStatus: "paused" }),
      resumeIndexing: () => set({ indexingStatus: "indexing" }),
      completeIndexing: () => set({ indexingStatus: "completed" }),
      updateIndexingProgress: (progress, currentFile, eta) =>
        set({
          indexingProgress: progress,
          currentIndexingFile: currentFile,
          indexingETA: eta,
        }),

      // File management
      files: [],
      recentFiles: [],
      indexedFiles: [],
      addFile: (file) =>
        set((state) => ({
          files: [
            {
              id: Date.now(),
              createdAt: new Date().toISOString(),
              modifiedAt: new Date().toISOString(),
              ...file,
            },
            ...state.files,
          ],
        })),
      updateFile: (id, updates) =>
        set((state) => ({
          files: state.files.map((file) =>
            file.id === id ? { ...file, ...updates, modifiedAt: new Date().toISOString() } : file,
          ),
        })),
      deleteFile: (id) =>
        set((state) => ({
          files: state.files.filter((file) => file.id !== id),
        })),
      addRecentFile: (file) =>
        set((state) => ({
          recentFiles: [file, ...state.recentFiles.slice(0, 9)],
        })),
      setIndexedFiles: (files) => set({ indexedFiles: files }),

      // Media library
      media: [],
      mediaLibrary: {
        images: [],
        audio: [],
        video: [],
        documents: [],
      },
      addMedia: (mediaItem) =>
        set((state) => ({
          media: [
            {
              id: Date.now(),
              createdAt: new Date().toISOString(),
              ...mediaItem,
            },
            ...state.media,
          ],
        })),
      updateMediaLibrary: (type, items) =>
        set((state) => ({
          mediaLibrary: {
            ...state.mediaLibrary,
            [type]: items,
          },
        })),

      // Notes state
      notes: [],
      addNote: (note) =>
        set((state) => ({
          notes: [
            {
              id: Date.now(),
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
              ...note,
            },
            ...state.notes,
          ],
        })),
      updateNote: (id, updates) =>
        set((state) => ({
          notes: state.notes.map((note) =>
            note.id === id ? { ...note, ...updates, updatedAt: new Date().toISOString() } : note,
          ),
        })),
      deleteNote: (id) =>
        set((state) => ({
          notes: state.notes.filter((note) => note.id !== id),
        })),

      // Tasks state
      tasks: [],
      addTask: (task) =>
        set((state) => ({
          tasks: [
            {
              id: Date.now(),
              createdAt: new Date().toISOString(),
              completed: false,
              priority: "medium",
              ...task,
            },
            ...state.tasks,
          ],
        })),
      updateTask: (id, updates) =>
        set((state) => ({
          tasks: state.tasks.map((task) => (task.id === id ? { ...task, ...updates } : task)),
        })),
      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        })),
      toggleTask: (id) =>
        set((state) => ({
          tasks: state.tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)),
        })),

      // History state
      history: [],
      addHistoryEntry: (entry) =>
        set((state) => ({
          history: [
            {
              id: Date.now(),
              timestamp: new Date().toISOString(),
              ...entry,
            },
            ...state.history.slice(0, 99), // Keep last 100 entries
          ],
        })),

      // Command line state
      commandHistory: [],
      commandOutput: [],
      addCommand: (command, output) =>
        set((state) => ({
          commandHistory: [...state.commandHistory, command],
          commandOutput: [
            ...state.commandOutput,
            {
              id: Date.now(),
              command,
              output,
              timestamp: new Date().toISOString(),
            },
          ],
        })),
      clearCommandOutput: () => set({ commandOutput: [] }),
      addCommandToHistory: (entry) =>
        set((state) => ({
          commandHistory: [
            ...state.commandHistory,
            {
              id: Date.now(),
              timestamp: new Date().toISOString(),
              ...entry,
            },
          ],
        })),
      clearCommandHistory: () => set({ commandHistory: [] }),

      // Search state
      searchQuery: "",
      searchResults: [],
      isSearching: false,
      setSearchQuery: (query) => set({ searchQuery: query }),
      setSearchResults: (results) => set({ searchResults: results }),
      setIsSearching: (searching) => set({ isSearching: searching }),

      // UI state
      activeTab: "home",
      setActiveTab: (tab) => set({ activeTab: tab }),
      sidebarCollapsed: false,
      toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

      // Modal state
      activeModal: null,
      modalData: null,
      openModal: (modal, data = null) => set({ activeModal: modal, modalData: data }),
      closeModal: () => set({ activeModal: null, modalData: null }),

      // Drag and drop state
      isDragging: false,
      setIsDragging: (dragging) => set({ isDragging: dragging }),

      // Summaries state
      summaries: [],
      addSummary: (summary) =>
        set((state) => ({
          summaries: [
            {
              id: Date.now(),
              createdAt: new Date().toISOString(),
              ...summary,
            },
            ...state.summaries,
          ],
        })),
      updateSummary: (id, updates) =>
        set((state) => ({
          summaries: state.summaries.map((summary) => (summary.id === id ? { ...summary, ...updates } : summary)),
        })),
      deleteSummary: (id) =>
        set((state) => ({
          summaries: state.summaries.filter((summary) => summary.id !== id),
        })),

      // Initialize app
      initializeApp: () => {
        const state = get()
        // Check if this is the first time running the app
        const isFirstRun = !localStorage.getItem("desktop-app-initialized")

        if (isFirstRun) {
          // Will be handled by initializeApp utility
          localStorage.setItem("desktop-app-initialized", "true")
        }

        // Load any persisted data or perform initialization
        if (!state.isSetupComplete && state.files.length === 0) {
          set({ setupStep: 0 })
        }
      },

      // Reset app (for testing or re-setup)
      resetApp: () =>
        set({
          isSetupComplete: false,
          setupStep: 0,
          setupData: {
            indexPath: "",
            storageOption: "sqlite",
            autoIndexing: true,
            fileTypes: ["pdf", "docx", "images", "audio", "video"],
            vectorDB: "chroma",
            termsAccepted: false,
          },
          indexingStatus: "idle",
          indexingProgress: 0,
          recentFiles: [],
          indexedFiles: [],
          notes: [],
          tasks: [],
          history: [],
          commandHistory: [],
          commandOutput: [],
          files: [],
          media: [],
          summaries: [],
        }),
    }),
    {
      name: "desktop-app-storage",
      partialize: (state) => ({
        theme: state.theme,
        isSetupComplete: state.isSetupComplete,
        setupData: state.setupData,
        files: state.files,
        recentFiles: state.recentFiles,
        indexedFiles: state.indexedFiles,
        media: state.media,
        mediaLibrary: state.mediaLibrary,
        notes: state.notes,
        tasks: state.tasks,
        history: state.history,
        summaries: state.summaries,
        commandHistory: state.commandHistory,
      }),
    },
  ),
)
