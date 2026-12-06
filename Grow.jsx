export default function Grow({ onBack, onNavigate }) {
  const performance = {
    rating: 4.9,
    totalTasks: 245,
    onTime: 98,
    attendance: 96,
    skills: [
      { name: 'Elderly Care', level: 92 },
      { name: 'Medication Management', level: 88 },
      { name: 'Emergency Response', level: 75 },
      { name: 'Patient Communication', level: 95 },
    ],
  }

  const achievements = [
    { icon: '🏆', title: 'Top Performer', desc: 'Top 5% this month', color: 'bg-amber-50 text-amber-600' },
    { icon: '⭐', title: '5-Star Rating', desc: '50+ client reviews', color: 'bg-yellow-50 text-yellow-600' },
    { icon: '🎯', title: 'Perfect Attendance', desc: '3 months streak', color: 'bg-green-50 text-green-600' },
    { icon: '📚', title: 'Fast Learner', desc: '12 modules completed', color: 'bg-purple-50 text-purple-600' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto pb-24">
      <div className="bg-white px-4 pt-6 pb-2 flex items-center justify-between border-b border-gray-100">
        <button onClick={onBack} className="text-gray-600 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-800">Grow</h1>
        <div className="w-9 h-9 rounded-full bg-teal-500 flex items-center justify-center text-white text-sm font-bold">PS</div>
      </div>

      <div className="p-4">
        <div className="bg-gradient-to-br from-teal-700 to-teal-600 text-white rounded-2xl p-6 text-center shadow-md">
          <p className="text-teal-100 text-xs">Overall Rating</p>
          <p className="text-6xl font-bold mt-2">{performance.rating}</p>
          <p className="text-yellow-300 text-3xl mt-1">★★★★★</p>
          <p className="text-teal-100 text-sm mt-2">Top 5% of all partners</p>
        </div>
      </div>

      <div className="px-4 grid grid-cols-2 gap-3">
        <div className="bg-white rounded-2xl shadow-sm p-4 text-center">
          <p className="text-3xl font-bold text-teal-700">{performance.totalTasks}</p>
          <p className="text-xs text-gray-500 mt-1">Tasks Completed</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm p-4 text-center">
          <p className="text-3xl font-bold text-green-600">{performance.onTime}%</p>
          <p className="text-xs text-gray-500 mt-1">On-Time Rate</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm p-4 text-center">
          <p className="text-3xl font-bold text-blue-600">{performance.attendance}%</p>
          <p className="text-xs text-gray-500 mt-1">Attendance</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm p-4 text-center">
          <p className="text-3xl font-bold text-purple-600">12</p>
          <p className="text-xs text-gray-500 mt-1">Skills Learned</p>
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-xs font-bold text-gray-500 tracking-wide mb-3">SKILLS</h3>
        <div className="space-y-3">
          {performance.skills.map((s, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-sm p-4">
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-800">{s.name}</span>
                <span className="text-sm font-bold text-teal-700">{s.level}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div 
                  className="bg-teal-600 h-2 rounded-full transition-all" 
                  style={{ width: `${s.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4">
        <h3 className="text-xs font-bold text-gray-500 tracking-wide mb-3">ACHIEVEMENTS</h3>
        <div className="grid grid-cols-2 gap-3">
          {achievements.map((a, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-sm p-4 text-center">
              <div className={`w-12 h-12 rounded-full mx-auto flex items-center justify-center text-2xl ${a.color}`}>
                {a.icon}
              </div>
              <p className="text-xs font-bold text-gray-800 mt-2">{a.title}</p>
              <p className="text-[10px] text-gray-500 mt-0.5">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}