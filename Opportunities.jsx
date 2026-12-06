import { useState, useEffect } from 'react'

export default function Opportunities({ onBack, onNavigate }) {
  const [activeTab, setActiveTab] = useState('opportunities')
  
  // Ye backend se aayega — abhi mock hai
  // Agar user ne 7+ days attendance nahi lagayi → showNewClientAlert = true
  // Agar lagayi hai → showNewClientAlert = false, sirf referral dikhega
  const [daysSinceLastAttendance, setDaysSinceLastAttendance] = useState(8)
  const showNewClientAlert = daysSinceLastAttendance >= 7

  // Referral earnings
  const referralEarnings = {
    equipment: 500,
    client: 2000,
    carePartner: 1500,
    total: 4000,
  }

  // New Client Alert — sirf 3 details
  const newClientAlert = {
    area: 'Arera Colony, Bhopal',  // Only area, no house no.
    dutyTime: '8:00 AM – 4:00 PM', // Kitne time ke liye
    dutyDate: 'Monday, 28 Oct 2026', // Kis date ko
    pay: 850,
    tags: ['Elder Care', 'Diabetic'],
  }

  const tabs = [
    { id: 'today', label: "Today's Duty" },
    { id: 'leave', label: 'Leave' },
    { id: 'opportunities', label: 'Opportunities' },
  ]

  const handleTabClick = (tabId) => {
    setActiveTab(tabId)
    if (tabId === 'today' && onNavigate) onNavigate('workday')
    if (tabId === 'leave' && onNavigate) onNavigate('leave')
  }

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto pb-24">
      {/* Header */}
      <div className="bg-white px-4 pt-6 pb-2 flex items-center justify-between border-b border-gray-100">
        <button onClick={onBack} className="text-gray-600 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-800">Opportunities</h1>
        <div className="w-9 h-9 rounded-full bg-teal-500 flex items-center justify-center text-white text-sm font-bold">PS</div>
      </div>

      {/* Tabs */}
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

      {/* Referral Earnings — Hamesha Dikhega */}
      <div className="p-4">
        <div className="bg-gradient-to-br from-teal-700 to-teal-600 text-white rounded-2xl p-4 shadow-md">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-teal-100 text-xs">💰 Referral Earnings</p>
              <p className="text-3xl font-bold mt-1">
                ₹{referralEarnings.total.toLocaleString('en-IN')}
              </p>
              <p className="text-teal-100 text-xs mt-1">Available to claim</p>
            </div>
            <button className="bg-white/20 text-white text-xs px-3 py-1.5 rounded-full font-medium active:scale-95">
              Claim →
            </button>
          </div>

          <div className="mt-4 pt-4 border-t border-white/20 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-lg">🔧</span>
                <div>
                  <p className="text-white text-xs font-medium">Equipment Referral</p>
                  <p className="text-teal-100 text-[10px]">Referred equipment</p>
                </div>
              </div>
              <p className="text-white font-bold text-sm">₹{referralEarnings.equipment}</p>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-lg">👥</span>
                <div>
                  <p className="text-white text-xs font-medium">Client Referral</p>
                  <p className="text-teal-100 text-[10px]">Referred client</p>
                </div>
              </div>
              <p className="text-white font-bold text-sm">₹{referralEarnings.client}</p>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-lg">👨‍⚕️</span>
                <div>
                  <p className="text-white text-xs font-medium">Care Partner Referral</p>
                  <p className="text-teal-100 text-[10px]">Referred care partner</p>
                </div>
              </div>
              <p className="text-white font-bold text-sm">₹{referralEarnings.carePartner}</p>
            </div>
          </div>
        </div>
      </div>

      {/* New Client Alert — SIRF agar 7+ days attendance nahi lagayi */}
      {showNewClientAlert && (
        <div className="px-4">
          <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-4 shadow-sm">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-xl flex-shrink-0">
                🎯
              </div>
              <div className="flex-1">
                <p className="text-amber-800 font-bold text-sm">New Client Opportunity</p>
                <p className="text-amber-600 text-xs mt-0.5">
                  Aapne {daysSinceLastAttendance} din se attendance nahi lagayi
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 space-y-3">
              {/* Area (sirf area, house no. nahi) */}
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 bg-teal-50 rounded-lg flex items-center justify-center text-lg flex-shrink-0">
                  📍
                </div>
                <div className="flex-1">
                  <p className="text-[10px] text-gray-500 font-medium">Area</p>
                  <p className="text-sm font-bold text-gray-800">{newClientAlert.area}</p>
                </div>
              </div>

              {/* Duty Time */}
              <div className="flex items-start gap-3 pt-3 border-t border-gray-100">
                <div className="w-9 h-9 bg-teal-50 rounded-lg flex items-center justify-center text-lg flex-shrink-0">
                  ⏰
                </div>
                <div className="flex-1">
                  <p className="text-[10px] text-gray-500 font-medium">Duty Time</p>
                  <p className="text-sm font-bold text-gray-800">{newClientAlert.dutyTime}</p>
                </div>
              </div>

              {/* Duty Date */}
              <div className="flex items-start gap-3 pt-3 border-t border-gray-100">
                <div className="w-9 h-9 bg-teal-50 rounded-lg flex items-center justify-center text-lg flex-shrink-0">
                  📅
                </div>
                <div className="flex-1">
                  <p className="text-[10px] text-gray-500 font-medium">Required From</p>
                  <p className="text-sm font-bold text-teal-700">{newClientAlert.dutyDate}</p>
                </div>
              </div>

              {/* Tags */}
              <div className="flex gap-2 pt-3 border-t border-gray-100">
                {newClientAlert.tags.map((tag, j) => (
                  <span key={j} className="text-[10px] bg-teal-50 text-teal-700 px-2 py-0.5 rounded-full font-medium">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Pay */}
              <div className="flex justify-between items-center pt-3 border-t border-gray-100">
                <span className="text-xs text-gray-500">Compensation</span>
                <span className="text-lg font-bold text-teal-700">₹{newClientAlert.pay}</span>
              </div>

              {/* Buttons */}
              <div className="flex gap-2 pt-1">
                <button className="flex-1 bg-gray-100 text-gray-600 py-2.5 rounded-xl font-medium text-sm active:scale-95 transition-transform">
                  Decline
                </button>
                <button className="flex-1 bg-teal-600 text-white py-2.5 rounded-xl font-medium text-sm active:scale-95 transition-transform">
                  Accept
                </button>
              </div>
            </div>

            <p className="text-[10px] text-amber-600 text-center mt-3 italic">
              📌 Detail (address, contact) accept karne ke baad milegi
            </p>
          </div>
        </div>
      )}

      {/* Agar attendance lagi hai — kuch aur nahi dikhega */}
      {!showNewClientAlert && (
        <div className="px-4">
          <div className="bg-teal-50 border border-teal-100 rounded-2xl p-4 text-center">
            <p className="text-3xl mb-2">✅</p>
            <p className="text-sm font-bold text-teal-800">Attendance Regular</p>
            <p className="text-xs text-teal-600 mt-1">
              Aap regularly attendance laga rahe hain
            </p>
            <p className="text-xs text-teal-500 mt-1">
              Referral earnings upar dekh sakte hain
            </p>
          </div>
        </div>
      )}
    </div>
  )
}