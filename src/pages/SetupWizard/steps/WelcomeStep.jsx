"use client"

import { Monitor, Zap, Shield, Sparkles } from "lucide-react"

export default function WelcomeStep({ onNext, isFirstStep }) {
  return (
    <div className="text-center space-y-8 p-8 md:p-12">
      {/* Hero Section */}
      <div className="space-y-4">
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-gray-100 dark:bg-neutral-900 rounded-2xl flex items-center justify-center shadow-lg">
            <Monitor className="w-10 h-10 text-indigo-500" />
          </div>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-stone-50">Welcome to Desktop App</h2>
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Your intelligent workspace for managing, indexing, and organizing all your digital content with AI-powered
          insights
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-8 my-12">
        <div className="text-center space-y-3">
          <div className="w-12 h-12 bg-gray-100 dark:bg-zinc-700 rounded-xl flex items-center justify-center mx-auto">
            <Zap className="w-6 h-6 text-indigo-500" />
          </div>
          <h3 className="font-semibold text-gray-900 dark:text-stone-50">Lightning Fast</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Instant search and indexing across all your files and media
          </p>
        </div>
        <div className="text-center space-y-3">
          <div className="w-12 h-12 bg-gray-100 dark:bg-zinc-700 rounded-xl flex items-center justify-center mx-auto">
            <Shield className="w-6 h-6 text-cyan-500" />
          </div>
          <h3 className="font-semibold text-gray-900 dark:text-stone-50">Secure & Private</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            All your data stays local with enterprise-grade security
          </p>
        </div>
        <div className="text-center space-y-3">
          <div className="w-12 h-12 bg-gray-100 dark:bg-zinc-700 rounded-xl flex items-center justify-center mx-auto">
            <Sparkles className="w-6 h-6 text-purple-500" />
          </div>
          <h3 className="font-semibold text-gray-900 dark:text-stone-50">AI-Powered</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Smart summaries, insights, and content understanding
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="pt-8">
        <p className="text-gray-600 dark:text-gray-400">Ready to transform your digital workspace?</p>
        <button onClick={onNext} className="mt-4 bg-gray-900 dark:bg-stone-50 text-white dark:text-gray-900 px-8 py-3 rounded-2xl hover:bg-gray-800 dark:hover:bg-gray-200 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105">
          Get Started
        </button>
      </div>
    </div>
  )
}