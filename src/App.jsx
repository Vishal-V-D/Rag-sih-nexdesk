"use client"

import { useEffect } from "react"
import { Routes, Route } from "react-router-dom"
import { useAppStore } from "./store/appStore"
import Layout from "./components/Layout"
import SetupWizard from "./pages/SetupWizard/SetupWizard"
import { initializeApp } from "../src/utils/initializeApp"

// Page imports
import Home from "./pages/Home/Home"
import Dashboard from "./pages/Dashboard/Dashboard"
import Notes from "./pages/Notes/Notes"
import Media from "./pages/Media/Media"
import Tasks from "./pages/Tasks/Tasks"
import History from "./pages/History/History"
import Viewer from "./pages/Viewer/Viewer"
import Summaries from "./pages/Summaries/Summaries"
import Settings from "./pages/Settings/Settings"
import CommandLine from "./pages/CommandLine/CommandLine"
import Preferences from "./pages/Profile/Preferences"
import Profile from "./pages/Profile/Profile"
import Notifications from "./pages/Notifications/Notifications"
function App() {
  const { theme, isSetupComplete } = useAppStore()

  useEffect(() => {
    initializeApp()
  }, [])

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [theme])

  if (!isSetupComplete) {
    return <SetupWizard />
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/profile/preferences" element={<Preferences />} />
        <Route path="/media" element={<Media />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/history" element={<History />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/setup" element={<SetupWizard />} />
        <Route path="/viewer" element={<Viewer />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/summaries" element={<Summaries />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/command-line" element={<CommandLine />} />
      </Routes>
    </Layout>
  )
}

export default App
