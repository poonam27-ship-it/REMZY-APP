import { useState } from 'react'

export default function Dashboard({ user, onNavigate }) {
  const [checkedIn, setCheckedIn] = useState(false)
  const [selectedTasks, setSelectedTasks] = useState([])
  const [notice, setNotice] = useState('')

  const tasks = ['Morning Walk', 'BP Check']

  const showNotice = (message) => {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 3500)
  }

  const stats = [
    { label: 'CARE POINTS', value: '2,340', sub: '+45 today' },
    { label: 'THIS MONTH', value: '24 shifts', sub: '100% on-time' },
    { label: 'RATING', value: '4.9 ★', sub: 'Top 5%' },
  ]

  const quickActions = [
    { icon: '⏰', label: 'Clock In', page: 'attendance', bg: 'bg-teal-50', color: 'text-teal-600' },
    { icon: '❤️', label: 'Care Tasks', page: 'care', bg: 'bg-red-50', color: 'text-red-500' },
    { icon: '📚', label: 'Learn', page: 'learn', bg: 'bg-purple-50', color: 'text-purple-600' },
    { icon: '₹', label: 'Earnings', page: 'earn', bg: 'bg-amber-50', color: 'text-amber-600' },
  ]

  const alerts = [
    { icon: '⏰', title: 'Shift starts at 09:00 — Mrs. Gupta, Sector 7', time: '8 min', timeColor: 'text-orange-500' },
    { icon: '📚', title: 'Complete "Medication Safety" module today', time: '2h left', timeColor: 'text-gray-500' },
    { icon: '💰', title: 'Salary credited: ₹18,450 for September', time: '1h ago', timeColor: 'text-gray-500' },
  ]

  const upcomingShifts = [
    { day: 'FRI', date: '26', name: 'Mr. Ramesh Patel', service: 'Diabetes care', time: '10:00–14:00' },
    { day: 'SAT', date: '27', name: 'Mrs. Sunita Devi', service: 'Elder care', time: '08:00–12:00' },
    { day: 'MON', date: '29', name: 'Mrs. Anita Gupta', service: 'Post-surgery', time: '09:00–13:00' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto pb-24">

      {/* Header */}
      <div className="bg-gradient-to-br from-teal-700 to-teal-600 px-4 pt-6 pb-24 rounded-b-3xl">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <span className="text-teal-700 font-bold">R</span>
            </div>
            <div>
              <p className="text-white font-bold text-sm">Remzy Care</p>
              <p className="text-teal-100 text-[10px]">Home Health Care</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative">
              <span className="text-white text-xl">🔔</span>
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="w-9 h-9 rounded-full bg-teal-500 flex items-center justify-center text-white text-sm font-bold border-2 border-white">
              PS
            </div>
          </div>
        </div>

        <div>
          <p className="text-teal-100 text-sm">Good evening ☀️</p>
          <h1 className="text-white text-2xl font-bold mt-1">
            {user?.full_name || 'Priya Sharma'}
          </h1>
          <p className="text-teal-100 text-xs mt-1">
            Care Partner · ID #CP-2847 · Bhopal Central
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 mt-5">
          {stats.map((s, i) => (
            <div key={i} className="bg-white/15 backdrop-blur rounded-xl p-3 border border-white/20">
              <p className="text-teal-100 text-[9px] font-medium tracking-wide">{s.label}</p>
              <p className="text-white text-lg font-bold mt-1">{s.value}</p>
              <p className="text-teal-100 text-[10px] mt-0.5">{s.sub}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Today's Duty */}
      <div className="-mt-16 mx-4">
        <div className="bg-white rounded-2xl shadow-md p-4">
          <div className="flex justify-between items-center mb-3">
            <h2 className="font-bold text-gray-800">Today's Duty</h2>
            <span className="text-xs text-teal-600 font-medium bg-teal-50 px-2 py-1 rounded-full">
              Thursday, Sep 25
            </span>
          </div>

          <div className="flex items-start gap-3 pb-3 border-b border-gray-100">
            <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center text-xl flex-shrink-0">
              👩
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-gray-800">Mrs. Anita Gupta</h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    09:00 – 13:00 · Post-surgery recovery
                  </p>
                </div>
                <span className="text-[10px] bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                  Active
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-1">📍 B-214 Arera Colony, Bhopal</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 py-3 border-b border-gray-100">
            <div className="text-center">
              <p className="text-teal-600 font-bold text-lg">09:02</p>
              <p className="text-[10px] text-gray-500">Check-in</p>
            </div>
            <div className="text-center border-x border-gray-100">
              <p className="text-orange-500 font-bold text-lg">4/7</p>
              <p className="text-[10px] text-gray-500">Tasks</p>
            </div>
            <div className="text-center">
              <p className="text-teal-600 font-bold text-lg">2.3 <span className="text-xs">km</span></p>
              <p className="text-[10px] text-gray-500">Travel</p>
            </div>
          </div>

          <button
            onClick={() => onNavigate('workday')}
            className="w-full mt-3 text-teal-600 text-sm font-medium text-right"
          >
            View Details →
          </button>
        </div>
      </div>

      <section className="px-4 mt-5" aria-label="Today's care work">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold tracking-wide text-gray-500">TODAY'S ASSIGNED PATIENT</p>
              <h2 className="mt-1 font-bold text-gray-800">Mrs. Anita Gupta</h2>
              <p className="text-xs text-gray-500 mt-1">Post-surgery recovery · Arera Colony</p>
            </div>
            <span className="w-11 h-11 rounded-full bg-teal-50 flex items-center justify-center text-2xl" aria-hidden="true">👩</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setCheckedIn(true)
              showNotice('Geofence verified. Your check-in has been recorded.')
            }}
            disabled={checkedIn}
            className="w-full mt-4 rounded-xl bg-teal-700 py-3 text-sm font-semibold text-white disabled:bg-green-700"
          >
            {checkedIn ? 'Checked In · Geofence Verified' : 'Check In'}
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mt-3">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-gray-800">Submit today's tasks</h2>
            <span className="text-xs text-gray-500">{selectedTasks.length}/{tasks.length} complete</span>
          </div>
          <div className="mt-2 divide-y divide-gray-100">
            {tasks.map((task) => {
              const selected = selectedTasks.includes(task)
              return (
                <label key={task} className="flex items-center gap-3 py-3 text-sm text-gray-700">
                  <input
                    type="checkbox"
                    checked={selected}
                    onChange={() => setSelectedTasks((current) => selected ? current.filter((item) => item !== task) : [...current, task])}
                    className="h-4 w-4 accent-teal-700"
                  />
                  {task}
                </label>
              )
            })}
          </div>
          <button
            type="button"
            onClick={() => showNotice('Tasks submitted to Client successfully')}
            disabled={selectedTasks.length === 0}
            className="w-full rounded-xl border border-teal-700 py-3 text-sm font-semibold text-teal-800 disabled:border-gray-200 disabled:text-gray-400"
          >
            Submit Work
          </button>
        </div>
      </section>
      {notice && <div role="status" className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-gray-900 px-4 py-3 text-sm font-medium text-white shadow-lg">{notice}</div>}

      {/* Quick Actions */}
      <div className="px-4 mt-6">
        <h2 className="text-xs font-bold text-gray-500 tracking-wide mb-3">QUICK ACTIONS</h2>
        <div className="grid grid-cols-4 gap-3">
          {quickActions.map((a, i) => (
            <button
              key={i}
              onClick={() => onNavigate(a.page)}
              className={`${a.bg} rounded-2xl py-4 flex flex-col items-center gap-2 active:scale-95 transition-transform`}
            >
              <span className={`text-2xl ${a.color}`}>{a.icon}</span>
              <span className="text-[10px] font-medium text-gray-700 text-center leading-tight">
                {a.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* ALERTS & UPDATES */}
      <div className="px-4 mt-6">
        <h2 className="text-xs font-bold text-gray-500 tracking-wide mb-3">ALERTS & UPDATES</h2>
        <div className="space-y-2">
          {alerts.map((a, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-sm p-3 flex items-start gap-3 border border-gray-100">
              <div className="w-8 h-8 bg-amber-50 rounded-lg flex items-center justify-center text-base flex-shrink-0">
                {a.icon}
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-800 font-medium leading-snug">{a.title}</p>
                <p className={`text-xs mt-1 font-medium ${a.timeColor}`}>{a.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* UPCOMING SHIFTS */}
      <div className="px-4 mt-6">
        <h2 className="text-xs font-bold text-gray-500 tracking-wide mb-3">UPCOMING SHIFTS</h2>
        <div className="space-y-2">
          {upcomingShifts.map((s, i) => (
            <button
              key={i}
              onClick={() => onNavigate('workday')}
              className="w-full bg-white rounded-2xl shadow-sm p-3 flex items-center gap-3 active:scale-95 transition-transform"
            >
              <div className="w-12 h-12 bg-teal-50 rounded-xl flex flex-col items-center justify-center flex-shrink-0">
                <span className="text-[9px] text-teal-600 font-medium">{s.day}</span>
                <span className="text-teal-700 font-bold text-base leading-none">{s.date}</span>
              </div>
              <div className="flex-1 text-left">
                <p className="font-bold text-gray-800 text-sm">{s.name}</p>
                <p className="text-xs text-gray-500 mt-0.5">{s.service} · {s.time}</p>
              </div>
              <span className="text-gray-300">›</span>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Navigation — Home | Workday | + | Attendance | Profile */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto">
        
        {/* Nav Bar */}
        <div className="bg-white border-t border-gray-200">
          <div className="flex justify-around items-center pt-3 pb-2 relative">
            
            {/* Home */}
            <button
              onClick={() => onNavigate('dashboard')}
              className="flex flex-col items-center gap-1 py-1 px-4 min-w-[60px]"
            >
              <span className="text-2xl">🏠</span>
              <span className="text-xs font-bold text-teal-700">Home</span>
            </button>

            {/* Workday */}
            <button
              onClick={() => onNavigate('workday')}
              className="flex flex-col items-center gap-1 py-1 px-4 min-w-[60px]"
            >
              <span className="text-2xl">💼</span>
              <span className="text-xs font-medium text-gray-500">Workday</span>
            </button>

            {/* Spacer for FAB */}
            <div className="w-16"></div>

            {/* Attendance */}
            <button
              onClick={() => onNavigate('attendance')}
              className="flex flex-col items-center gap-1 py-1 px-4 min-w-[60px]"
            >
              <span className="text-2xl">📅</span>
              <span className="text-xs font-medium text-gray-500">Attendance</span>
            </button>

            {/* Profile */}
            <button
              onClick={() => onNavigate('profile')}
              className="flex flex-col items-center gap-1 py-1 px-4 min-w-[60px]"
            >
              <span className="text-2xl">👤</span>
              <span className="text-xs font-medium text-gray-500">Profile</span>
            </button>

            {/* Center FAB — Plus Icon */}
            <button
              onClick={() => onNavigate('care')}
              className="absolute left-1/2 -translate-x-1/2 -top-7 w-16 h-16 rounded-full bg-teal-700 flex items-center justify-center text-white shadow-xl border-4 border-white active:scale-95 transition-transform z-10"
              style={{ boxShadow: '0 4px 12px rgba(15, 118, 110, 0.4)' }}
            >
              <span className="text-4xl font-light leading-none" style={{ marginTop: '-4px' }}>+</span>
            </button>

          </div>
        </div>
      </div>
    </div>
  )
}