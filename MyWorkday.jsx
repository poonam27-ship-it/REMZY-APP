import { useState } from 'react'

export default function MyWorkday({ onBack, onNavigate }) {
  const [activeTab, setActiveTab] = useState('today')

  const tabs = [
    { id: 'today', label: "Today's Duty" },
    { id: 'leave', label: 'Leave' },
    { id: 'opportunities', label: 'Opportunities' },
  ]

  const handleTabClick = (tabId) => {
    setActiveTab(tabId)
    if (tabId === 'leave' && onNavigate) onNavigate('leave')
    if (tabId === 'opportunities' && onNavigate) onNavigate('opportunities')
  }

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto pb-24">
      {/* Header */}
      <div className="bg-white px-4 pt-6 pb-2 flex items-center justify-between border-b border-gray-100">
        <button onClick={onBack} className="text-gray-600 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-800">My Workday</h1>
        <div className="w-9 h-9 rounded-full bg-teal-500 flex items-center justify-center text-white text-sm font-bold">PS</div>
      </div>

      {/* Tabs — 3 only */}
      <div className="bg-white border-b border-gray-100">
        <div className="flex overflow-x-auto px-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => handleTabClick(t.id)}
              className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                activeTab === t.id
                  ? 'border-teal-700 text-teal-700'
                  : 'border-transparent text-gray-500'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Current Status */}
        <div className="bg-white rounded-2xl shadow-sm p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500">Current Status</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span className="text-green-600 font-bold text-lg">On Duty</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-gray-900">09:02</p>
              <p className="text-xs text-gray-500">Clocked in</p>
            </div>
          </div>
          <button className="w-full mt-4 bg-red-50 text-red-600 font-medium py-3 rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-transform">
            <span className="w-3 h-3 bg-red-500 rounded"></span>
            Clock Out
          </button>
        </div>

        {/* Current Patient */}
        <div className="bg-white rounded-2xl shadow-sm p-4">
          <h3 className="font-bold text-gray-900 mb-3">Current Patient</h3>
          <div className="flex items-start gap-3">
            <div className="w-14 h-14 bg-gray-200 rounded-xl flex items-center justify-center text-2xl">👩</div>
            <div className="flex-1">
              <h4 className="font-bold text-gray-900">Mrs. Anita Gupta</h4>
              <p className="text-sm text-gray-600">78 yrs · Post-knee surgery</p>
              <p className="text-xs text-gray-500 mt-1">📍 B-214 Arera Colony, Bhopal</p>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="h-40 bg-gradient-to-br from-green-100 to-teal-50 flex items-center justify-center relative">
            <div className="text-center">
              <p className="text-4xl">🗺️</p>
              <p className="text-xs text-gray-500 mt-1">Map View</p>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 border-4 border-teal-500 rounded-full opacity-30"></div>
            </div>
          </div>
          <div className="p-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span className="text-xs font-medium text-gray-700">GPS Verified · Within 50m</span>
            </div>
            <span className="text-xs text-gray-500">23.2599° N</span>
          </div>
        </div>

        {/* Attendance Link */}
        <button
          onClick={() => onNavigate && onNavigate('attendance')}
          className="w-full bg-white rounded-2xl shadow-sm p-4 flex items-center justify-between active:scale-98 transition-transform"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center text-xl">📅</div>
            <div className="text-left">
              <p className="font-bold text-gray-800 text-sm">Attendance History</p>
              <p className="text-xs text-gray-500">View your records</p>
            </div>
          </div>
          <span className="text-gray-300">›</span>
        </button>
      </div>
    </div>
  )
}