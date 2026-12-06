import { useState } from 'react'

export default function Notifications({ onBack, onNavigate }) {
  const [tab, setTab] = useState('all')

  const notifications = [
    { id: 1, type: 'work', title: 'New Shift Assigned', msg: 'Kal 9 AM shift — Mrs. Gupta, Sector 7', time: '2h ago', icon: '💼' },
    { id: 2, type: 'care', title: 'Task Reminder', msg: 'Medication due in 30 minutes', time: '4h ago', icon: '💊' },
    { id: 3, type: 'system', title: 'App Update Available', msg: 'New version 1.0.1 is ready', time: '1d ago', icon: '⚙️' },
    { id: 4, type: 'work', title: 'Attendance Marked', msg: 'Aaj ki attendance mark ho gayi — 09:02 AM', time: '1d ago', icon: '✅' },
    { id: 5, type: 'care', title: 'New Client Added', msg: 'Mr. Ramesh Patel — Diabetes care', time: '2d ago', icon: '👤' },
    { id: 6, type: 'system', title: 'Salary Credited', msg: '₹18,450 credited to your account', time: '3d ago', icon: '💰' },
  ]

  const filtered = tab === 'all' ? notifications : notifications.filter(n => n.type === tab)

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto pb-24">
      <div className="bg-white px-4 pt-6 pb-2 flex items-center justify-between border-b border-gray-100">
        <button onClick={onBack} className="text-gray-600 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-800">Notifications</h1>
        <div className="w-9 h-9 rounded-full bg-teal-500 flex items-center justify-center text-white text-sm font-bold">PS</div>
      </div>

      <div className="bg-white border-b border-gray-100">
        <div className="flex px-2">
          {[
            { id: 'all', label: 'All' },
            { id: 'work', label: 'Work' },
            { id: 'care', label: 'Care' },
            { id: 'system', label: 'System' },
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${
                tab === t.id
                  ? 'border-teal-700 text-teal-700'
                  : 'border-transparent text-gray-500'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 space-y-2">
        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-5xl mb-3">🔕</p>
            <p className="text-gray-500">No notifications</p>
          </div>
        )}

        {filtered.map(n => (
          <div key={n.id} className="bg-white rounded-2xl shadow-sm p-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                {n.icon}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-gray-800 text-sm">{n.title}</h3>
                  <span className="text-xs text-gray-400 flex-shrink-0">{n.time}</span>
                </div>
                <p className="text-sm text-gray-600 mt-1">{n.msg}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}