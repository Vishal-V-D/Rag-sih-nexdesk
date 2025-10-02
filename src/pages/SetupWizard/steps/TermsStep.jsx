"use client"

import { useState } from "react"
import { useAppStore } from "../../../store/appStore"
import { FileText, Check } from "lucide-react"

export default function TermsStep({ onNext, onPrevious, canProceed }) {
  const { setupData, updateSetupData } = useAppStore()
  const [hasScrolled, setHasScrolled] = useState(false)

  const handleScroll = (e) => {
    const { scrollTop, scrollHeight, clientHeight } = e.target
    if (scrollTop + clientHeight >= scrollHeight - 10) {
      setHasScrolled(true)
    }
  }

  const handleAcceptTerms = (accepted) => {
    updateSetupData({ termsAccepted: accepted })
  }

  return (
    <div className="space-y-6 p-8 md:p-12">
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <div className="w-16 h-16 bg-gray-100 dark:bg-neutral-900 rounded-2xl flex items-center justify-center shadow-lg">
            <FileText className="w-8 h-8 text-indigo-500" />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-stone-50">Terms & Conditions</h2>
        <p className="text-gray-600 dark:text-gray-400">Please review and accept our terms to continue</p>
      </div>

      {/* Terms Content */}
      <div className="bg-gray-100 dark:bg-neutral-900 rounded-2xl p-6 h-64 overflow-y-auto border border-gray-200 dark:border-zinc-700" onScroll={handleScroll}>
        <div className="space-y-4 text-sm text-gray-700 dark:text-gray-300">
          <h3 className="font-semibold text-lg">Desktop App Terms of Service</h3>

          <div className="space-y-3">
            <h4 className="font-medium">1. Data Privacy & Security</h4>
            <p>
              Your data remains completely private and secure. All indexing and processing happens locally on your
              device. We do not collect, store, or transmit any of your personal files or content to external servers.
            </p>

            <h4 className="font-medium">2. Local Storage</h4>
            <p>
              The application stores configuration data, preferences, and metadata locally using your browser's storage
              mechanisms. You can clear this data at any time through the application settings.
            </p>

            <h4 className="font-medium">3. File Access</h4>
            <p>
              The application requires access to your selected folders and files for indexing purposes. This access is
              used solely for organizing, searching, and providing insights about your content.
            </p>

            <h4 className="font-medium">4. AI Processing</h4>
            <p>
              AI-powered features process your content locally when possible. Some features may use privacy-focused AI
              services that do not retain your data.
            </p>

            <h4 className="font-medium">5. Updates & Changes</h4>
            <p>
              We may update these terms from time to time. Continued use of the application constitutes acceptance of
              any changes.
            </p>

            <h4 className="font-medium">6. Limitation of Liability</h4>
            <p>
              The application is provided "as is" without warranties. We are not liable for any data loss or damages
              resulting from the use of this application.
            </p>

            <div className="pt-4 border-t border-gray-200 dark:border-zinc-700">
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Last updated: {new Date().toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Acceptance Checkbox */}
      <div className="space-y-4">
        <label className="flex items-start space-x-3 cursor-pointer">
          <div className="relative">
            <input
              type="checkbox"
              checked={setupData.termsAccepted}
              onChange={(e) => handleAcceptTerms(e.target.checked)}
              className="sr-only"
            />
            <div
              className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                setupData.termsAccepted
                  ? "bg-indigo-500 border-transparent"
                  : "bg-white dark:bg-zinc-800 border-gray-300 dark:border-zinc-700"
              }`}
            >
              {setupData.termsAccepted && <Check className="w-3 h-3 text-white" />}
            </div>
          </div>
          <span className="text-sm text-gray-700 dark:text-gray-300">
            I have read and agree to the Terms & Conditions
          </span>
        </label>

        {!hasScrolled && (
          <p className="text-xs text-amber-600 dark:text-amber-400">
            Please scroll through the entire document before accepting
          </p>
        )}
      </div>

      {/* Navigation */}
      <div className="flex justify-between pt-6">
        <button
          onClick={onPrevious}
          className="px-6 py-3 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
        >
          Previous
        </button>
        <button
          onClick={onNext}
          disabled={!canProceed}
          className={`px-6 py-3 rounded-2xl font-semibold transition-all ${
            canProceed
              ? "bg-gray-900 dark:bg-stone-50 text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-200 shadow-lg hover:shadow-xl"
              : "bg-gray-200 dark:bg-zinc-700 text-gray-400 dark:text-gray-500 cursor-not-allowed"
          }`}
        >
          Continue
        </button>
      </div>
    </div>
  )
}