import { useAppStore } from "../store/appStore"
import { initializeMockData } from "../data/mockData"

export const initializeApp = () => {
  const store = useAppStore.getState()

  // Check if this is the first time running the app
  const isFirstRun = !localStorage.getItem("desktop-app-initialized")

  if (isFirstRun) {
    // Initialize with mock data
    initializeMockData(useAppStore)

    // Mark as initialized
    localStorage.setItem("desktop-app-initialized", "true")

    // Set setup as incomplete to show wizard
    store.setSetupComplete(false)
  } else {
    // Load existing data from localStorage (handled by Zustand persist)
    // Ensure setup is complete if data exists
    if (store.files.length > 0 || store.notes.length > 0) {
      store.setSetupComplete(true)
    }
  }
}