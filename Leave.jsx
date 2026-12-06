import { useState } from 'react'

export default function Leave({ onBack, onNavigate }) {
  const [showForm, setShowForm] = useState(false)
  const [leaveType, setLeaveType] = useState('Casual')
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')
  const [reason, setReason] = useState('')

  const balances = [
    { type: 'Casual', total: 8, used: 3, color: 'text-teal-600', barColor: 'bg-teal-600' },
    { type: 'Medical', total: 6, used: 1, color: 'text-purple-600', barColor: 'bg-purple-600' },
    { type: 'Emergency', total: 2, used: 0, color: 'text-orange-600', barColor: 'bg-orange-500' },
  ]

  const history = [
    { type: 'Sick Leave', duration: '1d', date: 'Sep 18, 2026', status: 'Approved', icon: '🤒' },
    { type: 'Casual Leave', duration: '2d', date: 'Aug 3–4, 2026', status: 'Approved', icon: '☀️' },
    { type: 'Medical Leave', duration: '1d', date: 'Jul 15, 2026', status: 'Rejected', icon: '🏥' },
  ]

  const handleSubmit = () => {
    if (!fromDate || !toDate || !reason) {
      alert('Please fill all fields')
      return
    }
    alert(`Leave applied!\n\nType: ${leaveType}\nFrom: ${fromDate}\nTo: ${toDate}\nReason: ${reason}`)
    setShowForm(false)
    setFromDate('')
    setToDate('')
    setReason('')
  }

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto pb-24">
      {/* Header */}
      <div className="bg-white px-4 pt-6 pb-2 flex items-center justify-between border-b border-gray-100">
        <button onClick={onBack} className="text-gray-600 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-800">My Workday</h1>
        <div className="w-9 h-9 rounded-full bg-teal-500 flex items-center justify-center text-white text-sm font-bold">
          PS
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-100">
        <div className="flex overflow-x-auto px-2">
          {[
            { id: 'today', label: "Today's Duty" },
            { id: 'attendance', label: 'Attendance' },
            { id: 'leave', label: 'Leave' },
            { id: 'opportunities', label: 'Opportunities' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => {
                if (t.id === 'today' && onNavigate) onNavigate('workday')
                if (t.id === 'attendance' && onNavigate) onNavigate('attendance')
                if (t.id === 'opportunities' && onNavigate) onNavigate('opportunities')
              }}
              className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 ${
                t.id === 'leave'
                  ? 'border-teal-700 text-teal-700'
                  : 'border-transparent text-gray-500'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Balance Cards */}
      <div className="p-4 grid grid-cols-3 gap-2">
        {balances.map((b, i) => (
          <div key={i} className="bg-white rounded-2xl shadow-sm p-3">
            <p className="text-xs text-gray-500 font-medium">{b.type}</p>
            <p className={`text-2xl font-bold mt-1 ${b.color}`}>{b.total - b.used}</p>
            <p className="text-[10px] text-gray-500 mt-0.5">{b.used} used of {b.total}</p>
            <div className="w-full bg-gray-100 rounded-full h-1.5 mt-2">
              <div className={`h-1.5 rounded-full ${b.barColor}`} style={{ width: `${(b.used / b.total) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>

      {/* Apply Button — Ab Working! */}
      <div className="px-4">
        <button
          onClick={() => setShowForm(!showForm)}
          className="w-full bg-teal-600 text-white py-3 rounded-xl font-medium active:scale-95 transition-transform"
        >
          {showForm ? '✕ Cancel' : '+ Apply for Leave'}
        </button>
      </div>

      {/* Leave Form — Show When Clicked */}
      {showForm && (
        <div className="p-4">
          <div className="bg-white rounded-2xl shadow-sm p-4 space-y-3">
            <h3 className="font-bold text-gray-800">Apply for Leave</h3>

            {/* Leave Type */}
            <div>
              <label className="text-xs text-gray-500 font-medium">Leave Type</label>
              <select
                value={leaveType}
                onChange={(e) => setLeaveType(e.target.value)}
                className="w-full mt-1 p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 bg-gray-50"
              >
                <option>Casual</option>
                <option>Medical</option>
                <option>Emergency</option>
              </select>
            </div>

            {/* From Date */}
            <div>
              <label className="text-xs text-gray-500 font-medium">From Date</label>
              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="w-full mt-1 p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 bg-gray-50"
              />
            </div>

            {/* To Date */}
            <div>
              <label className="text-xs text-gray-500 font-medium">To Date</label>
              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="w-full mt-1 p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 bg-gray-50"
              />
            </div>

            {/* Reason */}
            <div>
              <label className="text-xs text-gray-500 font-medium">Reason</label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Enter reason for leave"
                rows={3}
                className="w-full mt-1 p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 bg-gray-50 resize-none"
              />
            </div>

            {/* Submit */}
            <button
              onClick={handleSubmit}
              className="w-full bg-teal-600 text-white py-3 rounded-xl font-medium active:scale-95 transition-transform"
            >
              Submit Request
            </button>
          </div>
        </div>
      )}

      {/* History */}
      <div className="p-4">
        <h3 className="font-bold text-gray-800 mb-3">Leave History</h3>
        <div className="space-y-2">
          {history.map((h, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-sm p-3 flex items-center gap-3">
              <span className="text-2xl">{h.icon}</span>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <p className="font-medium text-gray-800 text-sm">{h.type} · {h.duration}</p>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                    h.status === 'Approved' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'
                  }`}>
                    {h.status}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">{h.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}