import { useState } from 'react'

export default function Profile({ user, onBack, onLogout, onNavigate }) {
  const [showIssueDropdown, setShowIssueDropdown] = useState(false)
  const [selectedIssue, setSelectedIssue] = useState(null)
  const [showBreakdown, setShowBreakdown] = useState(false)

  const profile = {
    name: user?.full_name || 'Test Partner',
    id: 'CP-2847',
    role: 'Senior Care Partner',
    joined: 'Jan 2024',
    rating: 4.9,
    badge: 'Silver',
    phone: '+91 98765 43210',
    centerLocation: 'Bhopal Central Zone',
    bloodGroup: 'O+',
    dob: '15 Aug 1995',
    age: 31,
    gender: 'Female',
    totalShifts: 198,
    totalPatients: 34,
  }

  const performance = {
    overall: 92,
    breakdown: [
      { name: 'Uniform', score: 95 },
      { name: 'ID Card', score: 100 },
      { name: 'Attendance', score: 96 },
      { name: 'Client Care', score: 88 },
      { name: 'Work Quality', score: 85 },
    ],
  }

  const getPerformanceColor = (score) => {
    if (score >= 90) return { stroke: '#10B981', text: 'text-green-600', label: 'Excellent', bg: 'bg-green-50' }
    if (score >= 75) return { stroke: '#14B8A6', text: 'text-teal-600', label: 'Good', bg: 'bg-teal-50' }
    if (score >= 60) return { stroke: '#F59E0B', text: 'text-amber-600', label: 'Average', bg: 'bg-amber-50' }
    return { stroke: '#EF4444', text: 'text-red-600', label: 'Needs Improvement', bg: 'bg-red-50' }
  }

  const perf = getPerformanceColor(performance.overall)
  const radius = 32
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference - (performance.overall / 100) * circumference

  const issueOptions = [
    { id: 'salary', icon: '💰', label: 'Salary Issue', color: 'bg-amber-50 text-amber-600' },
    { id: 'client', icon: '👤', label: 'Client Misbehaviour', color: 'bg-red-50 text-red-600' },
    { id: 'extra', icon: '⏰', label: 'Extra Work', color: 'bg-purple-50 text-purple-600' },
    { id: 'remark', icon: '📝', label: 'Remark', color: 'bg-blue-50 text-blue-600' },
  ]

  const handleIssueSelect = (issue) => {
    setSelectedIssue(issue)
    setShowIssueDropdown(false)
    alert(`"${issue.label}" form khulega.`)
  }

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto pb-24">
      {/* Header */}
      <div className="bg-white px-4 pt-6 pb-2 flex items-center justify-between border-b border-gray-100">
        <button onClick={onBack} className="text-gray-600 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-800">My Profile</h1>
        <div className="w-9 h-9 rounded-full bg-teal-500 flex items-center justify-center text-white text-sm font-bold">PS</div>
      </div>

      {/* Profile Header (Teal) */}
      <div className="bg-gradient-to-br from-teal-700 to-teal-600 px-4 pt-5 pb-4">
        <div className="flex items-start gap-3">
          {/* Avatar */}
          <div className="relative flex-shrink-0">
            <div className="w-16 h-16 rounded-full bg-teal-500 flex items-center justify-center text-white text-2xl font-bold border-2 border-white">
              {profile.name.charAt(0)}
            </div>
            <span className="absolute bottom-0 right-0 w-4 h-4 bg-green-400 border-2 border-white rounded-full"></span>
          </div>

          {/* Name Info */}
          <div className="flex-1 min-w-0 pt-1">
            <h2 className="text-white text-xl font-bold truncate">{profile.name}</h2>
            <p className="text-teal-100 text-sm mt-0.5">{profile.role}</p>
            <p className="text-teal-100 text-xs mt-1">
              ID: {profile.id} · Joined {profile.joined}
            </p>
            <div className="flex items-center gap-2 mt-2">
              <span className="bg-white/20 text-white text-xs px-2 py-0.5 rounded-full font-medium flex items-center gap-1">
                🥈 {profile.badge}
              </span>
              <span className="bg-white/20 text-white text-xs px-2 py-0.5 rounded-full font-medium flex items-center gap-1">
                ⭐ {profile.rating}
              </span>
            </div>
          </div>

          {/* Performance Circle */}
          <div className="flex-shrink-0 relative">
            <div className="relative w-20 h-20">
              <svg className="w-20 h-20 transform -rotate-90">
                <circle
                  cx="40"
                  cy="40"
                  r={radius}
                  stroke="rgba(255, 255, 255, 0.2)"
                  strokeWidth="5"
                  fill="none"
                />
                <circle
                  cx="40"
                  cy="40"
                  r={radius}
                  stroke="#FFFFFF"
                  strokeWidth="5"
                  fill="none"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="round"
                  style={{ transition: 'stroke-dashoffset 0.5s ease' }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="text-white text-lg font-bold leading-none">{performance.overall}%</p>
                <p className="text-teal-100 text-[8px] mt-0.5">SCORE</p>
              </div>
            </div>

            {/* Red-to-Green Line */}
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-14 h-1.5 rounded-full bg-gradient-to-r from-red-500 via-amber-400 to-green-500">
              <div
                className="absolute -top-0.5 w-2 h-2 rounded-full bg-white shadow-md"
                style={{ left: `calc(${performance.overall}% - 4px)` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-2 mt-5">
          <div className="bg-white/15 backdrop-blur rounded-xl p-3 text-center border border-white/20">
            <p className="text-white font-bold text-xl">{profile.totalShifts}</p>
            <p className="text-teal-100 text-[10px] mt-0.5">Total Shifts</p>
          </div>
          <div className="bg-white/15 backdrop-blur rounded-xl p-3 text-center border border-white/20">
            <p className="text-white font-bold text-xl">{profile.totalPatients}</p>
            <p className="text-teal-100 text-[10px] mt-0.5">Patients Served</p>
          </div>
        </div>
      </div>

      {/* Performance Breakdown — Pura Detail (Jaise Pehle Tha) */}
      <div className="p-4">
        <div className="bg-white rounded-2xl shadow-sm p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-gray-800">Performance Breakdown</h3>
            <span className={`text-xs px-2 py-1 rounded-full font-bold ${perf.bg} ${perf.text}`}>
              {perf.label}
            </span>
          </div>

          <div className="space-y-3">
            {performance.breakdown.map((item, i) => {
              const itemColor = getPerformanceColor(item.score)
              return (
                <div key={i}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-gray-700">{item.name}</span>
                    <span className={`text-sm font-bold ${itemColor.text}`}>{item.score}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1.5">
                    <div
                      className="h-1.5 rounded-full transition-all"
                      style={{
                        width: `${item.score}%`,
                        backgroundColor: itemColor.stroke,
                      }}
                    ></div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Overall Score */}
          <div className="mt-4 pt-3 border-t border-gray-100">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-gray-500 font-medium">Overall Score</span>
              <span className={`text-sm font-bold ${perf.text}`}>{performance.overall}%</span>
            </div>
            <div className="relative w-full h-2 rounded-full bg-gradient-to-r from-red-500 via-amber-400 to-green-500">
              <div
                className="absolute -top-1.5 w-5 h-5 rounded-full bg-white border-2 shadow-md flex items-center justify-center"
                style={{
                  left: `calc(${performance.overall}% - 10px)`,
                  borderColor: perf.stroke,
                }}
              >
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: perf.stroke }}></div>
              </div>
            </div>
            <div className="flex justify-between mt-1">
              <span className="text-[9px] text-red-500 font-medium">Poor</span>
              <span className="text-[9px] text-amber-500 font-medium">Average</span>
              <span className="text-[9px] text-green-600 font-medium">Excellent</span>
            </div>
          </div>
        </div>
      </div>

      {/* Personal Information — 1-Column (Jaise Shuruaat Mein Tha) */}
      <div className="px-4">
        <div className="bg-white rounded-2xl shadow-sm p-4">
          <h3 className="font-bold text-gray-800 mb-3">Personal Information</h3>

          <div className="space-y-3">
            {/* Phone */}
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-teal-50 rounded-lg flex items-center justify-center text-base flex-shrink-0">
                📱
              </div>
              <div>
                <p className="text-[10px] text-gray-500">Phone</p>
                <p className="text-sm font-medium text-gray-800">{profile.phone}</p>
              </div>
            </div>

            {/* Center Location */}
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-teal-50 rounded-lg flex items-center justify-center text-base flex-shrink-0">
                📍
              </div>
              <div>
                <p className="text-[10px] text-gray-500">Center Location</p>
                <p className="text-sm font-medium text-gray-800">{profile.centerLocation}</p>
              </div>
            </div>

            {/* DOB */}
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-teal-50 rounded-lg flex items-center justify-center text-base flex-shrink-0">
                🎂
              </div>
              <div>
                <p className="text-[10px] text-gray-500">Date of Birth</p>
                <p className="text-sm font-medium text-gray-800">{profile.dob}</p>
              </div>
            </div>

            {/* Age / Gender */}
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-teal-50 rounded-lg flex items-center justify-center text-base flex-shrink-0">
                👤
              </div>
              <div>
                <p className="text-[10px] text-gray-500">Age / Gender</p>
                <p className="text-sm font-medium text-gray-800">{profile.age} yrs · {profile.gender}</p>
              </div>
            </div>

            {/* Blood Group */}
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-teal-50 rounded-lg flex items-center justify-center text-base flex-shrink-0">
                🩸
              </div>
              <div>
                <p className="text-[10px] text-gray-500">Blood Group</p>
                <p className="text-sm font-medium text-gray-800">{profile.bloodGroup}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Documents & Downloads */}
      <div className="p-4">
        <div className="bg-white rounded-2xl shadow-sm p-4">
          <h3 className="font-bold text-gray-800 mb-3">Documents & Downloads</h3>

          <div className="space-y-3">
            <button className="w-full flex items-center gap-3 p-3 bg-teal-50 rounded-xl active:scale-98 transition-transform">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-xl flex-shrink-0">
                💰
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm font-bold text-gray-800">Download Salary Slip</p>
                <p className="text-[10px] text-gray-500">Latest month payslip (PDF)</p>
              </div>
              <span className="text-teal-600 text-lg">⬇️</span>
            </button>

            <button className="w-full flex items-center gap-3 p-3 bg-teal-50 rounded-xl active:scale-98 transition-transform">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-xl flex-shrink-0">
                🆔
              </div>
              <div className="flex-1 text-left">
                <p className="text-sm font-bold text-gray-800">Download ID Card</p>
                <p className="text-[10px] text-gray-500">Your digital ID card (PDF)</p>
              </div>
              <span className="text-teal-600 text-lg">⬇️</span>
            </button>
          </div>
        </div>
      </div>

      {/* Issue Dropdown */}
      <div className="px-4">
        <div className="relative">
          <button
            onClick={() => setShowIssueDropdown(!showIssueDropdown)}
            className="w-full bg-white rounded-2xl shadow-sm p-4 flex items-center justify-between active:scale-98 transition-transform"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center text-xl">⚠️</div>
              <div className="text-left">
                <p className="font-bold text-gray-800 text-sm">Report an Issue</p>
                <p className="text-xs text-gray-500">
                  {selectedIssue ? selectedIssue.label : 'Select a category'}
                </p>
              </div>
            </div>
            <span className={`text-gray-400 text-lg transition-transform ${showIssueDropdown ? 'rotate-180' : ''}`}>
              ⌄
            </span>
          </button>

          {showIssueDropdown && (
            <div className="mt-2 bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              {issueOptions.map((issue, i) => (
                <button
                  key={issue.id}
                  onClick={() => handleIssueSelect(issue)}
                  className={`w-full flex items-center gap-3 p-3 active:bg-gray-50 transition-colors ${
                    i !== issueOptions.length - 1 ? 'border-b border-gray-100' : ''
                  }`}
                >
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-lg ${issue.color}`}>
                    {issue.icon}
                  </div>
                  <p className="text-sm font-medium text-gray-800 flex-1 text-left">{issue.label}</p>
                  <span className="text-gray-300">›</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Logout */}
      <div className="p-4">
        <button
          onClick={onLogout}
          className="w-full bg-red-50 text-red-600 py-3 rounded-xl font-bold active:scale-95 transition-transform flex items-center justify-center gap-2"
        >
          🚪 Logout
        </button>
      </div>

      <p className="text-center text-xs text-gray-400 pb-4">
        Remzy Care Partner · v1.0.0
      </p>
    </div>
  )
}