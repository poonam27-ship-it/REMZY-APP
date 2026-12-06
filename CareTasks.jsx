import { useState } from 'react'

export default function CareTasks({ onBack, onNavigate }) {
  const [activeTab, setActiveTab] = useState('tasks')
  const [showVitalForm, setShowVitalForm] = useState(false)
  const [showNoteForm, setShowNoteForm] = useState(false)
  
  const [tasks, setTasks] = useState([
    { id: 1, type: 'Medication', title: 'Administer morning medication', time: '09:15', done: true },
    { id: 2, type: 'Vitals', title: 'Blood pressure & glucose check', time: '09:30', done: true },
    { id: 3, type: 'Personal Care', title: 'Assist with morning bath & grooming', time: '10:00', done: true },
    { id: 4, type: 'Medical', urgent: true, title: 'Wound dressing — left knee', time: '10:30', done: false },
    { id: 5, type: 'Therapy', title: 'Physiotherapy exercises (20 min)', time: '11:00', done: false },
  ])

  // Vital form state
  const [vitalForm, setVitalForm] = useState({ bp: '', sugar: '', temp: '' })
  
  // Note form state
  const [noteText, setNoteText] = useState('')

  // Notes list
  const [notes, setNotes] = useState([
    { id: 1, time: 'Today, 09:30 AM', text: 'Patient had a restful night. Blood pressure and sugar levels are within normal range. Morning medication administered on time.' },
    { id: 2, time: 'Yesterday, 04:00 PM', text: 'Patient complained of mild knee pain. Applied cold compress as per care plan. Will monitor tomorrow.' },
  ])

  const tabs = [
    { id: 'tasks', label: 'Tasks' },
    { id: 'vitals', label: 'Vitals' },
    { id: 'notes', label: 'Notes' },
  ]

  const completedCount = tasks.filter(t => t.done).length
  const progress = Math.round((completedCount / tasks.length) * 100)

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  const getTagColor = (type) => {
    const colors = {
      'Medication': 'bg-purple-50 text-purple-600',
      'Vitals': 'bg-green-50 text-green-600',
      'Personal Care': 'bg-teal-50 text-teal-600',
      'Medical': 'bg-red-50 text-red-600',
      'Therapy': 'bg-blue-50 text-blue-600',
    }
    return colors[type] || 'bg-gray-50 text-gray-600'
  }

  const handleSaveVital = () => {
    if (!vitalForm.bp && !vitalForm.sugar && !vitalForm.temp) {
      alert('Please fill at least one field')
      return
    }
    alert(`Vital saved!\n\nBP: ${vitalForm.bp || 'N/A'}\nSugar: ${vitalForm.sugar || 'N/A'}\nTemp: ${vitalForm.temp || 'N/A'}`)
    setVitalForm({ bp: '', sugar: '', temp: '' })
    setShowVitalForm(false)
  }

  const handleSaveNote = () => {
    if (!noteText.trim()) {
      alert('Please write a note')
      return
    }
    const now = new Date()
    const timeStr = `Today, ${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')} ${now.getHours() >= 12 ? 'PM' : 'AM'}`
    setNotes([{ id: notes.length + 1, time: timeStr, text: noteText }, ...notes])
    setNoteText('')
    setShowNoteForm(false)
  }

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto pb-24">
      {/* Header */}
      <div className="bg-white px-4 pt-6 pb-2 flex items-center justify-between border-b border-gray-100">
        <button onClick={onBack} className="text-gray-600 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-800">Care Tasks</h1>
        <div className="w-9 h-9 rounded-full bg-teal-500 flex items-center justify-center text-white text-sm font-bold">PS</div>
      </div>

      {/* Client & Progress */}
      <div className="p-4">
        <div className="bg-white rounded-2xl shadow-sm p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl">👩</div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900">Mrs. Anita Gupta</h3>
              <p className="text-xs text-gray-500">Post-surgery care · Today's plan</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-teal-700">{progress}%</p>
              <p className="text-xs text-gray-500">{completedCount}/{tasks.length} done</p>
            </div>
          </div>
          <div className="mt-3 w-full bg-gray-100 rounded-full h-2">
            <div className="bg-teal-600 h-2 rounded-full transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-100">
        <div className="flex px-2">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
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

      {/* TASKS TAB */}
      {activeTab === 'tasks' && (
        <div className="p-4 space-y-3">
          {tasks.map(task => (
            <div key={task.id} className={`bg-white rounded-2xl shadow-sm p-4 ${task.done ? 'opacity-60' : ''}`}>
              <div className="flex items-start gap-3">
                <button
                  onClick={() => toggleTask(task.id)}
                  className={`w-7 h-7 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    task.done ? 'bg-teal-600 border-teal-600 text-white' : 'border-gray-300'
                  }`}
                >
                  {task.done && <span className="text-sm">✓</span>}
                </button>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getTagColor(task.type)}`}>
                      {task.type}
                    </span>
                    {task.urgent && (
                      <span className="text-xs bg-red-50 text-red-600 px-2 py-0.5 rounded-full font-medium">Urgent</span>
                    )}
                  </div>
                  <h4 className={`text-sm font-medium ${task.done ? 'line-through text-gray-400' : 'text-gray-900'}`}>
                    {task.title}
                  </h4>
                  <p className="text-xs text-orange-500 mt-1">⏰ {task.time}</p>
                </div>
                <button className="text-gray-400">⋮</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* VITALS TAB */}
      {activeTab === 'vitals' && (
        <div className="p-4 space-y-3">
          <div className="bg-white rounded-2xl shadow-sm p-4">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-bold text-gray-800">Blood Pressure</h3>
              <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-0.5 rounded-full">Normal</span>
            </div>
            <p className="text-3xl font-bold text-teal-700">120/80 <span className="text-sm text-gray-500">mmHg</span></p>
            <p className="text-xs text-gray-500 mt-1">Last checked: 09:30 AM</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-4">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-bold text-gray-800">Blood Sugar</h3>
              <span className="text-xs text-amber-600 font-medium bg-amber-50 px-2 py-0.5 rounded-full">Monitor</span>
            </div>
            <p className="text-3xl font-bold text-teal-700">140 <span className="text-sm text-gray-500">mg/dL</span></p>
            <p className="text-xs text-gray-500 mt-1">Last checked: 09:30 AM</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-4">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-bold text-gray-800">Temperature</h3>
              <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-0.5 rounded-full">Normal</span>
            </div>
            <p className="text-3xl font-bold text-teal-700">98.6 <span className="text-sm text-gray-500">°F</span></p>
            <p className="text-xs text-gray-500 mt-1">Last checked: 09:30 AM</p>
          </div>

          {/* Add Reading Button — WORKING */}
          <button
            onClick={() => setShowVitalForm(!showVitalForm)}
            className="w-full bg-teal-600 text-white py-3 rounded-xl font-medium active:scale-95 transition-transform"
          >
            {showVitalForm ? '✕ Cancel' : '+ Add New Reading'}
          </button>

          {/* Vital Form */}
          {showVitalForm && (
            <div className="bg-white rounded-2xl shadow-sm p-4 space-y-3">
              <h3 className="font-bold text-gray-800">Add New Reading</h3>

              <div>
                <label className="text-xs text-gray-500 font-medium">Blood Pressure (mmHg)</label>
                <input
                  type="text"
                  value={vitalForm.bp}
                  onChange={(e) => setVitalForm({ ...vitalForm, bp: e.target.value })}
                  placeholder="120/80"
                  className="w-full mt-1 p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 bg-gray-50"
                />
              </div>

              <div>
                <label className="text-xs text-gray-500 font-medium">Blood Sugar (mg/dL)</label>
                <input
                  type="text"
                  value={vitalForm.sugar}
                  onChange={(e) => setVitalForm({ ...vitalForm, sugar: e.target.value })}
                  placeholder="140"
                  className="w-full mt-1 p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 bg-gray-50"
                />
              </div>

              <div>
                <label className="text-xs text-gray-500 font-medium">Temperature (°F)</label>
                <input
                  type="text"
                  value={vitalForm.temp}
                  onChange={(e) => setVitalForm({ ...vitalForm, temp: e.target.value })}
                  placeholder="98.6"
                  className="w-full mt-1 p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 bg-gray-50"
                />
              </div>

              <button
                onClick={handleSaveVital}
                className="w-full bg-teal-600 text-white py-3 rounded-xl font-medium active:scale-95 transition-transform"
              >
                Save Reading
              </button>
            </div>
          )}
        </div>
      )}

      {/* NOTES TAB */}
      {activeTab === 'notes' && (
        <div className="p-4 space-y-3">
          {notes.map(note => (
            <div key={note.id} className="bg-white rounded-2xl shadow-sm p-4">
              <p className="text-xs text-teal-600 font-medium mb-2">{note.time}</p>
              <p className="text-sm text-gray-700">{note.text}</p>
            </div>
          ))}

          {/* Add Note Button — WORKING */}
          <button
            onClick={() => setShowNoteForm(!showNoteForm)}
            className="w-full bg-teal-600 text-white py-3 rounded-xl font-medium active:scale-95 transition-transform"
          >
            {showNoteForm ? '✕ Cancel' : '+ Add New Note'}
          </button>

          {/* Note Form */}
          {showNoteForm && (
            <div className="bg-white rounded-2xl shadow-sm p-4 space-y-3">
              <h3 className="font-bold text-gray-800">Add New Note</h3>

              <textarea
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Write your note here..."
                rows={4}
                className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 bg-gray-50 resize-none"
              />

              <button
                onClick={handleSaveNote}
                className="w-full bg-teal-600 text-white py-3 rounded-xl font-medium active:scale-95 transition-transform"
              >
                Save Note
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}