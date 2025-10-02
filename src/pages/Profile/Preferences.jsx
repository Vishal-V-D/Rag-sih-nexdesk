"use client"

import { useState } from "react"
import { Palette, Globe, Volume2, Monitor, Moon, Sun, ArrowLeft, Save, Layout } from "lucide-react"

export default function Preferences() {
  const [preferences, setPreferences] = useState({
    theme: "dark",
    language: "en",
    timezone: "UTC-8",
    soundEnabled: true,
    animationsEnabled: true,
    compactMode: false,
    fontSize: "medium",
    autoTheme: false,
    highContrast: false,
    reducedMotion: false,
  })

  const handlePreferenceChange = (key, value) => {
    setPreferences((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="space-y-6 min-h-screen bg-white dark:bg-neutral-800">
      <div className="flex items-center space-x-4 mb-6">
        <button className="p-2 hover:bg-gray-100 dark:hover:bg-neutral-900 rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-stone-50">Preferences</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Customize your application experience</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Appearance */}
        <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-gray-900 dark:bg-stone-50 rounded-lg p-2">
              <Palette className="w-6 h-6 text-white dark:text-gray-900" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-stone-50">Appearance</h2>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="font-medium text-gray-900 dark:text-stone-50 mb-3">Theme</h3>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: "light", icon: Sun, label: "Light" },
                  { value: "dark", icon: Moon, label: "Dark" },
                  { value: "auto", icon: Monitor, label: "Auto" },
                ].map((theme) => (
                  <button
                    key={theme.value}
                    onClick={() => handlePreferenceChange("theme", theme.value)}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      preferences.theme === theme.value
                        ? "border-gray-900 dark:border-stone-50 bg-gray-50 dark:bg-neutral-900"
                        : "border-gray-200 dark:border-zinc-700 hover:border-gray-300 dark:hover:border-zinc-600"
                    }`}
                  >
                    <theme.icon className="w-6 h-6 text-gray-600 dark:text-gray-400 mx-auto mb-2" />
                    <span className="text-sm font-medium text-gray-900 dark:text-stone-50">{theme.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-medium text-gray-900 dark:text-stone-50 mb-3">Font Size</h3>
              <select
                value={preferences.fontSize}
                onChange={(e) => handlePreferenceChange("fontSize", e.target.value)}
                className="w-full bg-gray-50 dark:bg-neutral-900 text-gray-900 dark:text-stone-50 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-400"
              >
                <option value="small">Small</option>
                <option value="medium">Medium</option>
                <option value="large">Large</option>
                <option value="extra-large">Extra Large</option>
              </select>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900 dark:text-stone-50">High Contrast</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Improve visibility</p>
              </div>
              <button
                onClick={() => handlePreferenceChange("highContrast", !preferences.highContrast)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  preferences.highContrast ? "bg-gray-900 dark:bg-stone-50" : "bg-gray-200 dark:bg-neutral-700"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    preferences.highContrast ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Localization */}
        <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-gray-900 dark:bg-stone-50 rounded-lg p-2">
              <Globe className="w-6 h-6 text-white dark:text-gray-900" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-stone-50">Localization</h2>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="font-medium text-gray-900 dark:text-stone-50 mb-3">Language</h3>
              <select
                value={preferences.language}
                onChange={(e) => handlePreferenceChange("language", e.target.value)}
                className="w-full bg-gray-50 dark:bg-neutral-900 text-gray-900 dark:text-stone-50 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-400"
              >
                <option value="en">English</option>
                <option value="es">Español</option>
                <option value="fr">Français</option>
                <option value="de">Deutsch</option>
                <option value="ja">日本語</option>
                <option value="zh">中文</option>
              </select>
            </div>

            <div>
              <h3 className="font-medium text-gray-900 dark:text-stone-50 mb-3">Timezone</h3>
              <select
                value={preferences.timezone}
                onChange={(e) => handlePreferenceChange("timezone", e.target.value)}
                className="w-full bg-gray-50 dark:bg-neutral-900 text-gray-900 dark:text-stone-50 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-400"
              >
                <option value="UTC-12">UTC-12 (Baker Island)</option>
                <option value="UTC-8">UTC-8 (Pacific Time)</option>
                <option value="UTC-5">UTC-5 (Eastern Time)</option>
                <option value="UTC+0">UTC+0 (Greenwich Mean Time)</option>
                <option value="UTC+1">UTC+1 (Central European Time)</option>
                <option value="UTC+9">UTC+9 (Japan Standard Time)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Interface */}
        <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-gray-900 dark:bg-stone-50 rounded-lg p-2">
              <Layout className="w-6 h-6 text-white dark:text-gray-900" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-stone-50">Interface</h2>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900 dark:text-stone-50">Compact Mode</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Reduce spacing and padding</p>
              </div>
              <button
                onClick={() => handlePreferenceChange("compactMode", !preferences.compactMode)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  preferences.compactMode ? "bg-gray-900 dark:bg-stone-50" : "bg-gray-200 dark:bg-neutral-700"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    preferences.compactMode ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900 dark:text-stone-50">Animations</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Enable smooth transitions</p>
              </div>
              <button
                onClick={() => handlePreferenceChange("animationsEnabled", !preferences.animationsEnabled)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  preferences.animationsEnabled ? "bg-gray-900 dark:bg-stone-50" : "bg-gray-200 dark:bg-neutral-700"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    preferences.animationsEnabled ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900 dark:text-stone-50">Reduced Motion</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Minimize motion effects</p>
              </div>
              <button
                onClick={() => handlePreferenceChange("reducedMotion", !preferences.reducedMotion)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  preferences.reducedMotion ? "bg-gray-900 dark:bg-stone-50" : "bg-gray-200 dark:bg-neutral-700"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    preferences.reducedMotion ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Audio */}
        <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-gray-900 dark:bg-stone-50 rounded-lg p-2">
              <Volume2 className="w-6 h-6 text-white dark:text-gray-900" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-stone-50">Audio</h2>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900 dark:text-stone-50">Sound Effects</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Play notification sounds</p>
              </div>
              <button
                onClick={() => handlePreferenceChange("soundEnabled", !preferences.soundEnabled)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  preferences.soundEnabled ? "bg-gray-900 dark:bg-stone-50" : "bg-gray-200 dark:bg-neutral-700"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    preferences.soundEnabled ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button className="bg-gray-900 dark:bg-stone-50 text-white dark:text-gray-900 px-8 py-3 rounded-xl hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors flex items-center space-x-2 font-semibold">
          <Save className="w-5 h-5" />
          <span>Save Preferences</span>
        </button>
      </div>
    </div>
  )
}
