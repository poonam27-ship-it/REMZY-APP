import { useState } from 'react'

export default function Settings({ onBack, onNavigate, onLogout }) {
  const [language, setLanguage] = useState('hi')
  const [notifications, setNotifications] = useState(true)
  const [sound, setSound] = useState(true)

  const Toggle = ({ value, onChange }) => (
    <label className="relative inline-block w-12 h-6 cursor-pointer">
      <input
        type="checkbox"
        checked={value}
        onChange={(e) => onChange(e.target.checked)}
        className="opacity-0 w-0 h-0"
      />
      <span className={`absolute inset-0 rounded-full transition-colors ${value ? 'bg-teal-600' : 'bg-gray-300'}`}>
        <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${value ? 'translate-x-6' : 'translate-x-0'}`}></span>
      </span>
    </label>
  )

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto pb-24">
      {/* Header */}
      <div className="bg-white px-4 pt-6 pb-2 flex items-center justify-between border-b border-gray-100">
        <button onClick={onBack} className="text-gray-600 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-800">Settings</h1>
        <div className="w-9 h-9 rounded-full bg-teal-500 flex items-center justify-center text-white text-sm font-bold">PS</div>
      </div>

      <div className="p-4 space-y-3">
        {/* Language */}
        <div className="bg-white rounded-2xl shadow-sm p-4">
          <label className="font-bold text-gray-800 block mb-2 flex items-center gap-2">
            <span>🌐</span> Language
          </label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 bg-gray-50"
          >
            <option value="hi">हिंदी (Hindi)</option>
            <option value="en">English</option>
          </select>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-2xl shadow-sm p-4">
          <h2 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
            <span>🔔</span> Notifications
          </h2>

          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <div>
              <p className="text-sm font-medium text-gray-800">Push Notifications</p>
              <p className="text-xs text-gray-500">New shifts, tasks, updates</p>
            </div>
            <Toggle value={notifications} onChange={setNotifications} />
          </div>

          <div className="flex justify-between items-center py-2 pt-3">
            <div>
              <p className="text-sm font-medium text-gray-800">Sound</p>
              <p className="text-xs text-gray-500">Message & alert sounds</p>
            </div>
            <Toggle value={sound} onChange={setSound} />
          </div>
        </div>

        {/* Privacy */}
        <div className="bg-white rounded-2xl shadow-sm p-4">
          <h2 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
            <span>🔒</span> Privacy & Security
          </h2>
          <div className="space-y-2">
            <button className="w-full text-left py-2 flex justify-between items-center active:scale-98">
              <span className="text-sm text-gray-700">Change Password</span>
              <span className="text-gray-400">›</span>
            </button>
            <button className="w-full text-left py-2 flex justify-between items-center border-t border-gray-100 active:scale-98">
              <span className="text-sm text-gray-700">Privacy Policy</span>
              <span className="text-gray-400">›</span>
            </button>
            <button className="w-full text-left py-2 flex justify-between items-center border-t border-gray-100 active:scale-98">
              <span className="text-sm text-gray-700">Terms of Service</span>
              <span className="text-gray-400">›</span>
            </button>
          </div>
        </div>

        {/* About */}
        <div className="bg-white rounded-2xl shadow-sm p-4">
          <h2 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
            <span>ℹ️</span> About
          </h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">App Version</span>
              <span className="text-gray-800 font-medium">1.0.0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Build</span>
              <span className="text-gray-800 font-medium">2026.10</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Company</span>
              <span className="text-gray-800 font-medium">Remzy Home Health Care</span>
            </div>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={onLogout}
          className="w-full bg-red-50 text-red-600 py-3 rounded-xl font-medium active:scale-95 transition-transform flex items-center justify-center gap-2"
        >
          🚪 Logout
        </button>

        {/* Footer */}
        <p className="text-center text-xs text-gray-400 pt-2 pb-4">
          © 2026 Remzy Home Health Care · Bhopal
        </p>
      </div>
    </div>
  )
}