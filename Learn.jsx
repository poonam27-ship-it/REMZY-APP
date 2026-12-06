import { useState } from 'react'

export default function Learn({ onBack, onNavigate }) {
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [currentLevel, setCurrentLevel] = useState(0)

  const courses = [
    {
      id: 1,
      title: 'Basic First Aid',
      description: 'Essential emergency response skills',
      icon: '🚑',
      color: 'bg-red-50 text-red-600',
      levels: 4,
      completed: 2,
      totalVideos: 12,
    },
    {
      id: 2,
      title: 'Elderly Care Basics',
      description: 'Complete guide to elderly patient care',
      icon: '👴',
      color: 'bg-blue-50 text-blue-600',
      levels: 5,
      completed: 1,
      totalVideos: 15,
    },
    {
      id: 3,
      title: 'Medication Management',
      description: 'Safe medication administration',
      icon: '💊',
      color: 'bg-purple-50 text-purple-600',
      levels: 3,
      completed: 0,
      totalVideos: 9,
    },
    {
      id: 4,
      title: 'Infection Control',
      description: 'Prevent infection spread',
      icon: '🧼',
      color: 'bg-green-50 text-green-600',
      levels: 4,
      completed: 4,
      totalVideos: 12,
    },
  ]

  const courseLevels = [
    {
      level: 1,
      title: 'Introduction to First Aid',
      videoUrl: 'https://youtube.com/watch?v=xxx',
      duration: '15 min',
      status: 'completed',
      quizScore: 85,
      locked: false,
    },
    {
      level: 2,
      title: 'CPR Techniques',
      videoUrl: 'https://youtube.com/watch?v=xxx',
      duration: '20 min',
      status: 'completed',
      quizScore: 92,
      locked: false,
    },
    {
      level: 3,
      title: 'Wound Dressing',
      videoUrl: 'https://youtube.com/watch?v=xxx',
      duration: '18 min',
      status: 'in-progress',
      quizScore: null,
      locked: false,
    },
    {
      level: 4,
      title: 'Emergency Response',
      videoUrl: 'https://youtube.com/watch?v=xxx',
      duration: '25 min',
      status: 'locked',
      quizScore: null,
      locked: true,
    },
  ]

  // Course Detail View
  if (selectedCourse) {
    return (
      <div className="min-h-screen bg-gray-50 max-w-md mx-auto pb-24">
        {/* Header */}
        <div className="bg-white px-4 pt-6 pb-2 flex items-center justify-between border-b border-gray-100">
          <button onClick={() => setSelectedCourse(null)} className="text-gray-600 text-lg">←</button>
          <h1 className="text-xl font-bold text-gray-800">Course Details</h1>
          <div className="w-9 h-9 rounded-full bg-teal-500 flex items-center justify-center text-white text-sm font-bold">PS</div>
        </div>

        {/* Course Header */}
        <div className="p-4">
          <div className="bg-white rounded-2xl shadow-sm p-4">
            <div className="flex items-center gap-3">
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-3xl ${selectedCourse.color}`}>
                {selectedCourse.icon}
              </div>
              <div className="flex-1">
                <h2 className="font-bold text-gray-800">{selectedCourse.title}</h2>
                <p className="text-xs text-gray-500 mt-1">{selectedCourse.description}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs bg-teal-50 text-teal-700 px-2 py-0.5 rounded-full font-medium">
                    {selectedCourse.completed}/{selectedCourse.levels} levels
                  </span>
                  <span className="text-xs text-gray-500">{selectedCourse.totalVideos} videos</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Levels */}
        <div className="px-4 space-y-3">
          <h3 className="text-xs font-bold text-gray-500 tracking-wide mb-1">LEVELS</h3>
          {courseLevels.map((level, i) => (
            <div
              key={i}
              className={`bg-white rounded-2xl shadow-sm p-4 ${
                level.locked ? 'opacity-60' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  level.status === 'completed'
                    ? 'bg-green-100 text-green-600'
                    : level.status === 'in-progress'
                    ? 'bg-teal-100 text-teal-600'
                    : 'bg-gray-100 text-gray-400'
                }`}>
                  {level.status === 'completed' ? '✓' : level.locked ? '🔒' : level.level}
                </div>

                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs text-gray-500">Level {level.level}</p>
                      <h4 className="font-bold text-gray-800 text-sm mt-0.5">{level.title}</h4>
                    </div>
                    {level.status === 'completed' && level.quizScore && (
                      <span className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-full font-bold">
                        {level.quizScore}%
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-gray-500 mt-1">⏱️ {level.duration}</p>

                  {level.locked ? (
                    <p className="text-xs text-gray-400 mt-2 italic">
                      Complete previous level to unlock
                    </p>
                  ) : level.status === 'completed' ? (
                    <button className="w-full mt-3 bg-teal-50 text-teal-700 py-2 rounded-xl text-xs font-medium active:scale-95">
                      Watch Again
                    </button>
                  ) : (
                    <button className="w-full mt-3 bg-teal-600 text-white py-2 rounded-xl text-xs font-medium active:scale-95">
                      ▶ Start Learning
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // Courses List View
  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto pb-24">
      {/* Header */}
      <div className="bg-white px-4 pt-6 pb-2 flex items-center justify-between border-b border-gray-100">
        <button onClick={onBack} className="text-gray-600 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-800">Learn & Grow</h1>
        <div className="w-9 h-9 rounded-full bg-teal-500 flex items-center justify-center text-white text-sm font-bold">PS</div>
      </div>

      {/* Stats Banner */}
      <div className="p-4">
        <div className="bg-gradient-to-br from-teal-700 to-teal-600 text-white rounded-2xl p-4 shadow-md">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-teal-100 text-xs">Overall Progress</p>
              <p className="text-3xl font-bold mt-1">58%</p>
              <p className="text-teal-100 text-xs mt-1">7 of 12 modules completed</p>
            </div>
            <div className="text-5xl">📚</div>
          </div>
        </div>
      </div>

      {/* Courses */}
      <div className="p-4">
        <h3 className="text-xs font-bold text-gray-500 tracking-wide mb-3">RECOMMENDED COURSES</h3>
        <div className="space-y-3">
          {courses.map(course => (
            <button
              key={course.id}
              onClick={() => setSelectedCourse(course)}
              className="w-full bg-white rounded-2xl shadow-sm p-4 flex items-center gap-3 active:scale-98 transition-transform"
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 ${course.color}`}>
                {course.icon}
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-bold text-gray-800 text-sm">{course.title}</h3>
                <p className="text-xs text-gray-500 mt-0.5">{course.description}</p>
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                    <div
                      className="bg-teal-600 h-1.5 rounded-full"
                      style={{ width: `${(course.completed / course.levels) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-500 font-medium">
                    {course.completed}/{course.levels}
                  </span>
                </div>
              </div>
              <span className="text-gray-300 text-lg">›</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}