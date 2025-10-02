"use client"

import { useState } from "react"
import { useAppStore } from "../../store/appStore"
import WelcomeStep from "./steps/WelcomeStep"
import TermsStep from "./steps/TermsStep"
import PreferencesStep from "./steps/PreferencesStep"
import IndexingSetupStep from "./steps/IndexingSetupStep"
import FinishStep from "./steps/FinishStep"
import { Monitor, Zap, Shield, Sparkles, FileText, Settings, Database, CheckCircle, ChevronRight } from "lucide-react"

const STEPS = [
  { id: 0, title: "Welcome", icon: Monitor },
  { id: 1, title: "Terms & Conditions", icon: FileText },
  { id: 2, title: "App Preferences", icon: Settings },
  { id: 3, title: "Indexing Setup", icon: Database },
  { id: 4, title: "Finish", icon: CheckCircle },
]

export default function SetupWizard() {
  const { setupStep, setSetupStep, setupData, completeSetup } = useAppStore()
  const [isTransitioning, setIsTransitioning] = useState(false)
  
  const handleNext = () => {
    if (setupStep < STEPS.length - 1) {
      setIsTransitioning(true)
      setTimeout(() => {
        setSetupStep(setupStep + 1)
        setIsTransitioning(false)
      }, 150)
    }
  }

  const handlePrevious = () => {
    if (setupStep > 0) {
      setIsTransitioning(true)
      setTimeout(() => {
        setSetupStep(setupStep - 1)
        setIsTransitioning(false)
      }, 150)
    }
  }
  
  const handleComplete = () => {
    completeSetup()
  }

  const canProceed = () => {
    switch(setupStep) {
      case 1:
        return setupData.termsAccepted;
      case 2:
        return setupData.indexPath.length > 0;
      case 3:
        return setupData.fileTypes.length > 0 && setupData.vectorDB.length > 0;
      default:
        return true;
    }
  }

  const renderStepContent = () => {
    switch(setupStep) {
      case 0:
        return <WelcomeStep onNext={handleNext} isFirstStep={true} />;
      case 1:
        return <TermsStep onNext={handleNext} onPrevious={handlePrevious} canProceed={canProceed()} />;
      case 2:
        return <PreferencesStep onNext={handleNext} onPrevious={handlePrevious} canProceed={canProceed()} />;
      case 3:
        return <IndexingSetupStep onNext={handleNext} onPrevious={handlePrevious} canProceed={canProceed()} />;
      case 4:
        return <FinishStep onComplete={handleComplete} />;
      default:
        return null;
    }
  }

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-800 flex items-center justify-center p-8">
      <div className="w-full max-w-6xl border-2 border-white flex flex-col md:flex-row bg-white dark:bg-zinc-800 rounded-3xl shadow-2xl overflow-hidden">
        {/* Left Sidebar for Steps */}
        <div className="md:w-1/4 bg-gray-100 dark:bg-neutral-900 p-8 flex flex-col justify-between flex-shrink-0">
          <div className="space-y-6">
            <div className="flex items-center space-x-3 text-gray-900 dark:text-stone-50">
                <div className="w-12 h-12 bg-gray-200 dark:bg-zinc-800 rounded-xl flex items-center justify-center">
                    <Monitor className="w-6 h-6 text-indigo-500" />
                </div>
                <h1 className="text-xl font-bold">Desktop App Setup</h1>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
                Let's get your workspace configured and ready to go.
            </p>
          </div>
          <div className="space-y-4">
            {STEPS.map((step) => {
              const Icon = step.icon;
              const isCurrent = setupStep === step.id;
              const isCompleted = setupStep > step.id;
              return (
                <button
                  key={step.id}
                  onClick={() => setSetupStep(step.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
                    isCurrent
                      ? "bg-indigo-500 text-white shadow-lg"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-zinc-800"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                      isCurrent
                        ? "bg-white text-indigo-500"
                        : isCompleted
                        ? "bg-green-500 text-white"
                        : "bg-gray-300 dark:bg-zinc-700 text-gray-500"
                    }`}
                  >
                    {isCompleted ? <CheckCircle className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                  </div>
                  <span className={`font-semibold ${isCurrent ? "" : "dark:text-gray-300"}`}>{step.title}</span>
                </button>
              );
            })}
          </div>
          <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400 pt-8">
            <span>Step {setupStep + 1} of {STEPS.length}</span>
            <ChevronRight className="w-4 h-4" />
          </div>
        </div>

        {/* Right Content for Steps */}
        <div className="flex-1 p-8 overflow-y-auto max-h-[95vh]">
          <div
            className={`transition-all duration-150 ${
              isTransitioning ? "opacity-0 transform translate-y-2" : "opacity-100 transform translate-y-0"
            }`}
          >
            {renderStepContent()}
          </div>
        </div>
      </div>
    </div>
  )
}