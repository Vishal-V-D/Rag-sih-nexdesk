"use client"

import { useState } from "react"
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Edit3,
  Save,
  X,
  Camera,
  Shield,
  Bell,
  Key,
  Download,
  Trash2,
} from "lucide-react"

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false)
  const [profileData, setProfileData] = useState({
    name: "Alex Johnson",
    email: "alex.johnson@example.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    joinDate: "January 2023",
    bio: "AI researcher and document intelligence enthusiast. Passionate about leveraging technology to make information more accessible and actionable.",
    avatar: null,
  })

  const [editData, setEditData] = useState(profileData)

  const handleSave = () => {
    setProfileData(editData)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditData(profileData)
    setIsEditing(false)
  }

  const stats = [
    { label: "Documents Processed", value: "1,247", icon: "📄" },
    { label: "Summaries Generated", value: "89", icon: "✨" },
    { label: "Search Queries", value: "2,156", icon: "🔍" },
    { label: "Storage Used", value: "2.4 GB", icon: "💾" },
  ]

  return (
    <div className="space-y-6 min-h-screen ">
      <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-gray-600 to-gray-800 dark:from-gray-400 dark:to-gray-600"></div>

        <div className="relative px-8 pb-8">
          <div className="flex items-end space-x-6 -mt-16">
            <div className="relative">
              <div className="w-32 h-32 bg-white dark:bg-zinc-800 rounded-full p-2 shadow-xl">
                <div className="w-full h-full bg-gradient-to-br from-gray-600 to-gray-800 dark:from-gray-400 dark:to-gray-600 rounded-full flex items-center justify-center">
                  <User className="w-16 h-16 text-white" />
                </div>
              </div>
              <button className="absolute bottom-2 right-2 w-10 h-10 bg-gray-900 dark:bg-stone-50 text-white dark:text-gray-900 rounded-full flex items-center justify-center hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors shadow-lg">
                <Camera className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 pt-4">
              {isEditing ? (
                <div className="space-y-4">
                  <input
                    type="text"
                    value={editData.name}
                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                    className="text-3xl font-bold bg-transparent border-b-2 border-gray-300 dark:border-zinc-600 focus:border-gray-600 dark:focus:border-gray-400 focus:outline-none text-gray-900 dark:text-stone-50 w-full"
                  />
                  <textarea
                    value={editData.bio}
                    onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                    className="w-full bg-gray-50 dark:bg-neutral-900 rounded-lg p-3 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-400 resize-none"
                    rows={3}
                  />
                </div>
              ) : (
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-stone-50">{profileData.name}</h1>
                  <p className="text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">{profileData.bio}</p>
                </div>
              )}
            </div>

            <div className="pt-4">
              {isEditing ? (
                <div className="flex space-x-2">
                  <button
                    onClick={handleSave}
                    className="bg-gray-900 dark:bg-stone-50 text-white dark:text-gray-900 px-6 py-2 rounded-xl hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors flex items-center space-x-2"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save</span>
                  </button>
                  <button
                    onClick={handleCancel}
                    className="bg-gray-100 dark:bg-neutral-900 text-gray-700 dark:text-gray-300 px-6 py-2 rounded-xl hover:bg-gray-200 dark:hover:bg-neutral-800 transition-colors flex items-center space-x-2"
                  >
                    <X className="w-4 h-4" />
                    <span>Cancel</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsEditing(true)}
                  className="bg-gray-900 dark:bg-stone-50 text-white dark:text-gray-900 px-6 py-2 rounded-xl hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors flex items-center space-x-2"
                >
                  <Edit3 className="w-4 h-4" />
                  <span>Edit Profile</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-2xl">{stat.icon}</span>
              <span className="text-2xl font-bold text-gray-900 dark:text-stone-50">{stat.value}</span>
            </div>
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-stone-50 mb-6">Contact Information</h2>

          <div className="space-y-4">
            {isEditing ? (
              <>
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                  <input
                    type="email"
                    value={editData.email}
                    onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                    className="flex-1 bg-gray-50 dark:bg-neutral-900 rounded-lg px-3 py-2 text-gray-900 dark:text-stone-50 focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-400"
                  />
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                  <input
                    type="tel"
                    value={editData.phone}
                    onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                    className="flex-1 bg-gray-50 dark:bg-neutral-900 rounded-lg px-3 py-2 text-gray-900 dark:text-stone-50 focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-400"
                  />
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                  <input
                    type="text"
                    value={editData.location}
                    onChange={(e) => setEditData({ ...editData, location: e.target.value })}
                    className="flex-1 bg-gray-50 dark:bg-neutral-900 rounded-lg px-3 py-2 text-gray-900 dark:text-stone-50 focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-gray-400"
                  />
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                  <span className="text-gray-900 dark:text-stone-50">{profileData.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                  <span className="text-gray-900 dark:text-stone-50">{profileData.phone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                  <span className="text-gray-900 dark:text-stone-50">{profileData.location}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                  <span className="text-gray-900 dark:text-stone-50">Joined {profileData.joinDate}</span>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-stone-50 mb-6">Account Settings</h2>

          <div className="space-y-4">
            <button
              onClick={() => (window.location.href = "/profile/settings")}
              className="w-full flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-neutral-900 rounded-lg transition-colors group"
            >
              <div className="flex items-center space-x-3">
                <Shield className="w-5 h-5 text-gray-500 dark:text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300" />
                <span className="text-gray-900 dark:text-stone-50">Privacy & Security</span>
              </div>
              <span className="text-gray-400 group-hover:text-gray-500">→</span>
            </button>

            <button
              onClick={() => (window.location.href = "/profile/preferences")}
              className="w-full flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-neutral-900 rounded-lg transition-colors group"
            >
              <div className="flex items-center space-x-3">
                <Bell className="w-5 h-5 text-gray-500 dark:text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300" />
                <span className="text-gray-900 dark:text-stone-50">Preferences</span>
              </div>
              <span className="text-gray-400 group-hover:text-gray-500">→</span>
            </button>

            <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-neutral-900 rounded-lg transition-colors group">
              <div className="flex items-center space-x-3">
                <Key className="w-5 h-5 text-gray-500 dark:text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300" />
                <span className="text-gray-900 dark:text-stone-50">Change Password</span>
              </div>
              <span className="text-gray-400 group-hover:text-gray-500">→</span>
            </button>

            <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-neutral-900 rounded-lg transition-colors group">
              <div className="flex items-center space-x-3">
                <Download className="w-5 h-5 text-gray-500 dark:text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300" />
                <span className="text-gray-900 dark:text-stone-50">Export Data</span>
              </div>
              <span className="text-gray-400 group-hover:text-gray-500">→</span>
            </button>

            <button className="w-full flex items-center justify-between p-3 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors group">
              <div className="flex items-center space-x-3">
                <Trash2 className="w-5 h-5 text-red-500 group-hover:text-red-600" />
                <span className="text-red-500 group-hover:text-red-600">Delete Account</span>
              </div>
              <span className="text-red-400 group-hover:text-red-500">→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
