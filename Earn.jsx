import { useState } from 'react'

export default function Earn({ onBack, onNavigate }) {
  const [activeTab, setActiveTab] = useState('salary')

  const performance = {
    score: 92,
    totalDuty: 24,
    expectedDuty: 26,
    performanceLevel: 'excellent', // excellent, good, average, poor
  }

  const getPerformanceColor = (score) => {
    if (score >= 90) return { from: 'from-green-500', to: 'to-green-600', text: 'text-green-600', bg: 'bg-green-50' }
    if (score >= 75) return { from: 'from-teal-500', to: 'to-teal-600', text: 'text-teal-600', bg: 'bg-teal-50' }
    if (score >= 60) return { from: 'from-amber-500', to: 'to-amber-600', text: 'text-amber-600', bg: 'bg-amber-50' }
    return { from: 'from-red-500', to: 'to-red-600', text: 'text-red-600', bg: 'bg-red-50' }
  }

  const perf = getPerformanceColor(performance.score)

  const breakdown = [
    { icon: '📅', label: 'Regular Shifts (22)', amount: 15000, color: 'text-gray-800' },
    { icon: '⏰', label: 'Overtime (6 hrs)', amount: 900, color: 'text-gray-800' },
    { icon: '⭐', label: 'Performance Bonus', amount: 800, color: 'text-gray-800' },
    { icon: '📚', label: 'Learning Bonus', amount: 500, color: 'text-gray-800' },
    { icon: '✅', label: 'Punctuality Bonus', amount: 250, color: 'text-gray-800' },
    { icon: '🏛️', label: 'PF Deduction', amount: -900, color: 'text-red-500' },
    { icon: '📋', label: 'ESI Deduction', amount: -100, color: 'text-red-500' },
  ]

  const tabs = [
    { id: 'salary', label: 'Salary' },
    { id: 'points', label: 'Care Points' },
    { id: 'history', label: 'History' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto pb-24">
      {/* Header */}
      <div className="bg-white px-4 pt-6 pb-2 flex items-center justify-between border-b border-gray-100">
        <button onClick={onBack} className="text-gray-600 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-800">Earnings</h1>
        <div className="w-9 h-9 rounded-full bg-teal-500 flex items-center justify-center text-white text-sm font-bold">PS</div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-100">
        <div className="flex px-2">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${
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

      {activeTab === 'salary' && (
        <div className="p-4 space-y-4">
          {/* Performance Score — Top */}
          <div className="bg-white rounded-2xl shadow-sm p-4">
            <div className="flex items-center gap-4">
              {/* Performance Circle */}
              <div className="relative w-20 h-20 flex-shrink-0">
                <svg className="w-20 h-20 transform -rotate-90">
                  <circle
                    cx="40"
                    cy="40"
                    r="34"
                    stroke="#E5E7EB"
                    strokeWidth="6"
                    fill="none"
                  />
                  <circle
                    cx="40"
                    cy="40"
                    r="34"
                    stroke="#0D9488"
                    strokeWidth="6"
                    fill="none"
                    strokeDasharray={`${(performance.score / 100) * 213.6} 213.6`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-xl font-bold text-teal-700">{performance.score}%</p>
                    <p className="text-[8px] text-gray-500">SCORE</p>
                  </div>
                </div>
              </div>

              <div className="flex-1">
                <p className="text-xs text-gray-500">Performance Rating</p>
                <p className={`text-lg font-bold ${perf.text} mt-0.5`}>
                  {performance.score >= 90 ? 'Excellent 🏆' : performance.score >= 75 ? 'Good 👍' : 'Average 📊'}
                </p>
                
                {/* Red-to-Green Line */}
                <div className="mt-3">
                  <div className="w-full h-2 rounded-full bg-gradient-to-r from-red-500 via-amber-500 via-teal-500 to-green-500"></div>
                  <div className="flex justify-between mt-1">
                    <span className="text-[9px] text-red-500 font-medium">Poor</span>
                    <span className="text-[9px] text-amber-500 font-medium">Avg</span>
                    <span className="text-[9px] text-teal-500 font-medium">Good</span>
                    <span className="text-[9px] text-green-600 font-medium">Excellent</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Duty Count */}
            <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-gray-100">
              <div className="text-center">
                <p className="text-2xl font-bold text-teal-700">{performance.totalDuty}</p>
                <p className="text-xs text-gray-500">Duties Completed</p>
              </div>
              <div className="text-center border-l border-gray-100">
                <p className="text-2xl font-bold text-gray-400">{performance.expectedDuty}</p>
                <p className="text-xs text-gray-500">Expected</p>
              </div>
            </div>
          </div>

          {/* Salary Card */}
          <div className="bg-gradient-to-br from-teal-700 to-teal-600 rounded-2xl p-5 text-white shadow-md">
            <p className="text-teal-100 text-sm">September 2026 Earnings</p>
            <p className="text-4xl font-bold mt-2">₹18,450</p>
            <p className="text-teal-100 text-xs mt-1">Credited · Sep 28, 2026</p>

            <div className="grid grid-cols-3 gap-2 mt-5 pt-4 border-t border-white/20">
              <div>
                <p className="text-teal-100 text-[10px]">Base Pay</p>
                <p className="font-bold text-sm mt-0.5">₹15,000</p>
              </div>
              <div>
                <p className="text-teal-100 text-[10px]">Bonus</p>
                <p className="font-bold text-sm mt-0.5">₹2,450</p>
              </div>
              <div>
                <p className="text-teal-100 text-[10px]">Deductions</p>
                <p className="font-bold text-sm mt-0.5">−₹1,000</p>
              </div>
            </div>
          </div>

          {/* Breakdown */}
          <div className="bg-white rounded-2xl shadow-sm p-4">
            <h2 className="font-bold text-gray-800 mb-3">This Month's Breakdown</h2>
            <div className="space-y-3">
              {breakdown.map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{item.icon}</span>
                    <span className="text-sm text-gray-700">{item.label}</span>
                  </div>
                  <span className={`text-sm font-bold ${item.color}`}>
                    {item.amount < 0 ? '−' : ''}₹{Math.abs(item.amount).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Download Button */}
          <button className="w-full bg-teal-600 text-white py-3 rounded-xl font-medium active:scale-95 transition-transform">
            📄 Download Payslip
          </button>
        </div>
      )}

      {activeTab === 'points' && (
        <div className="p-4">
          <div className="bg-white rounded-2xl shadow-sm p-6 text-center">
            <p className="text-5xl font-bold text-teal-600">2,340</p>
            <p className="text-sm text-gray-500 mt-2">Total Care Points</p>
            <p className="text-xs text-green-600 mt-1">+45 today</p>
          </div>
        </div>
      )}

      {activeTab === 'history' && (
        <div className="p-4 space-y-2">
          {[
            { month: 'August 2026', amount: 17600, status: 'Paid' },
            { month: 'July 2026', amount: 18200, status: 'Paid' },
            { month: 'June 2026', amount: 17800, status: 'Paid' },
          ].map((h, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-sm p-4 flex justify-between items-center">
              <div>
                <p className="font-medium text-gray-800">{h.month}</p>
                <p className="text-xs text-gray-500">₹{h.amount.toLocaleString('en-IN')}</p>
              </div>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                {h.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}