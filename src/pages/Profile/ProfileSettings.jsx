"use client"

import { useState } from "react"
import { Shield, Bell, Key, Eye, Save, ArrowLeft, Activity } from "lucide-react"

export default function ProfileSettings() {
  const [settings, setSettings] = useState({
    twoFactorAuth: true,
    emailNotifications: true,
    pushNotifications: false,
    dataSharing: false,
    profileVisibility: "private",
    activityTracking: true,
    autoSave: true,
    sessionTimeout: "30",
  })

  const handleSettingChange = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="space-y-6 min-h-screen bg-white dark:bg-neutral-800">
      <div className="flex items-center space-x-4 mb-6">
        <button className="p-2 hover:bg-gray-100 dark:hover:bg-neutral-900 rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-stone-50">Profile Settings</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Manage your account security and privacy preferences</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Security Settings */}
        <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-gray-900 dark:bg-stone-50 rounded-lg p-2">
              <Shield className="w-6 h-6 text-white dark:text-gray-900" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-stone-50">Security</h2>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900 dark:text-stone-50">Two-Factor Authentication</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Add an extra layer of security</p>
              </div>
              <button
                onClick={() => handleSettingChange("twoFactorAuth", !settings.twoFactorAuth)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.twoFactorAuth ? "bg-gray-900 dark:bg-stone-50" : "bg-gray-200 dark:bg-neutral-700"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.twoFactorAuth ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900 dark:text-stone-50">Session Timeout</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Auto-logout after inactivity</p>
              </div>
              <select
                value={settings.sessionTimeout}
                onChange={(e) => handleSettingChange("sessionTimeout", e.target.value)}
                className="bg-gray-50 dark:bg-neutral-900 text-gray-900 dark:text-stone-50 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-400"
              >
                <option value="15">15 minutes</option>
                <option value="30">30 minutes</option>
                <option value="60">1 hour</option>
                <option value="240">4 hours</option>
              </select>
            </div>

            <button className="w-full flex items-center justify-center space-x-2 bg-gray-100 dark:bg-neutral-900 text-gray-700 dark:text-gray-300 py-3 rounded-lg hover:bg-gray-200 dark:hover:bg-neutral-800 transition-colors">
              <Key className="w-4 h-4" />
              <span>Change Password</span>
            </button>
          </div>
        </div>

        {/* Privacy Settings */}
        <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-gray-900 dark:bg-stone-50 rounded-lg p-2">
              <Eye className="w-6 h-6 text-white dark:text-gray-900" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-stone-50">Privacy</h2>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900 dark:text-stone-50">Profile Visibility</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Who can see your profile</p>
              </div>
              <select
                value={settings.profileVisibility}
                onChange={(e) => handleSettingChange("profileVisibility", e.target.value)}
                className="bg-gray-50 dark:bg-neutral-900 text-gray-900 dark:text-stone-50 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-400"
              >
                <option value="public">Public</option>
                <option value="private">Private</option>
                <option value="contacts">Contacts Only</option>
              </select>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900 dark:text-stone-50">Data Sharing</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Share usage data for improvements</p>
              </div>
              <button
                onClick={() => handleSettingChange("dataSharing", !settings.dataSharing)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.dataSharing ? "bg-gray-900 dark:bg-stone-50" : "bg-gray-200 dark:bg-neutral-700"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.dataSharing ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900 dark:text-stone-50">Activity Tracking</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Track usage analytics</p>
              </div>
              <button
                onClick={() => handleSettingChange("activityTracking", !settings.activityTracking)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.activityTracking ? "bg-gray-900 dark:bg-stone-50" : "bg-gray-200 dark:bg-neutral-700"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.activityTracking ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-gray-900 dark:bg-stone-50 rounded-lg p-2">
              <Bell className="w-6 h-6 text-white dark:text-gray-900" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-stone-50">Notifications</h2>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900 dark:text-stone-50">Email Notifications</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Receive updates via email</p>
              </div>
              <button
                onClick={() => handleSettingChange("emailNotifications", !settings.emailNotifications)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.emailNotifications ? "bg-gray-900 dark:bg-stone-50" : "bg-gray-200 dark:bg-neutral-700"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.emailNotifications ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900 dark:text-stone-50">Push Notifications</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Browser notifications</p>
              </div>
              <button
                onClick={() => handleSettingChange("pushNotifications", !settings.pushNotifications)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.pushNotifications ? "bg-gray-900 dark:bg-stone-50" : "bg-gray-200 dark:bg-neutral-700"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.pushNotifications ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Application Settings */}
        <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-gray-900 dark:bg-stone-50 rounded-lg p-2">
              <Activity className="w-6 h-6 text-white dark:text-gray-900" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-stone-50">Application</h2>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900 dark:text-stone-50">Auto-Save</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Automatically save changes</p>
              </div>
              <button
                onClick={() => handleSettingChange("autoSave", !settings.autoSave)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.autoSave ? "bg-gray-900 dark:bg-stone-50" : "bg-gray-200 dark:bg-neutral-700"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.autoSave ? "translate-x-6" : "translate-x-1"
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
          <span>Save Changes</span>
        </button>
      </div>
    </div>
  )
}
