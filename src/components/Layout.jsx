"use client"

import { useEffect } from "react"
import { useAppStore } from "../store/appStore"
import { handleKeyboardShortcut } from "../utils/helpers"
import TopNavigation from "./TopNavigation"
import SearchModal from "./SearchModal"
import CommandPalette from "./CommandPalette"
import UploadModal from "./UploadModal"

export default function Layout({ children }) {
  const { activeModal, openModal, closeModal } = useAppStore()

  useEffect(() => {
    const shortcuts = {
      "ctrl+k": () => openModal("search"),
      "ctrl+i": () => openModal("upload"),
      "ctrl+shift+p": () => openModal("command-palette"),
      escape: () => closeModal(),
    }

    const handleKeyDown = (event) => {
      handleKeyboardShortcut(event, shortcuts)
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [openModal, closeModal])

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      {/* Top Navigation */}
      <TopNavigation />

      {/* Main Content */}
      <main className="flex-1 overflow-hidden">
        <div className="h-full p-6">{children}</div>
      </main>

      {/* Modals */}
      {activeModal === "search" && <SearchModal />}
      {activeModal === "command-palette" && <CommandPalette />}
      {activeModal === "upload" && <UploadModal />}
    </div>
  )
}
