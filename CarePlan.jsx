import { useState } from 'react'

export default function CarePlan({ onBack, onNavigate }) {
  const [activeTab, setActiveTab] = useState('plan')

  const carePlan = {
    client: 'Mrs. Anita Gupta',
    age: '78 yrs',
    condition: 'Post-knee surgery',
    address: 'B-214 Arera Colony, Bhopal',
    bloodGroup: 'B+',
    conditions: ['Diabetes Type 2', 'Hypertension'],
    medications: [
      { name: 'Metformin', dosage: '500mg', time: 'Morning, Night' },
      { name: 'Amlodipine', dosage: '5mg', time: 'Morning' },
      { name: 'Paracetamol', dosage: '650mg', time: 'As needed' },
    ],
    diet: 'Low salt, low sugar. Soft foods. Plenty of water.',
    special: 'Check sugar levels daily at 9:30 AM',
  }

  const notes = [
    { id: 1, date: 'Today, 09:30 AM', text: 'Patient had a restful night. BP and sugar levels normal. Morning medication administered on time.' },
    { id: 2, date: 'Yesterday, 04:00 PM', text: 'Complained of mild knee pain. Applied cold compress as per care plan.' },
    { id: 3, date: 'Sep 23, 10:00 AM', text: 'Physiotherapy session completed. Patient showed good progress.' },
  ]

  const tabs = [
    { id: 'plan', label: 'Care Plan' },
    { id: 'notes', label: 'Care Notes' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto pb-24">
      <div className="bg-white px-4 pt-6 pb-2 flex items-center justify-between border-b border-gray-100">
        <button onClick={onBack} className="text-gray-600 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-800">Care Plan & Notes</h1>
        <div className="w-9 h-9 rounded-full bg-teal-500 flex items-center justify-center text-white text-sm font-bold">PS</div>
      </div>

      <div className="p-4">
        <div className="bg-white rounded-2xl shadow-sm p-4">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-teal-100 rounded-full flex items-center justify-center text-2xl">👩</div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-800">{carePlan.client}</h3>
              <p className="text-xs text-gray-500 mt-0.5">{carePlan.age} · {carePlan.condition}</p>
              <p className="text-xs text-gray-500 mt-0.5">📍 {carePlan.address}</p>
            </div>
          </div>
        </div>
      </div>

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

      {activeTab === 'plan' && (
        <div className="p-4 space-y-4">
          <div className="bg-white rounded-2xl shadow-sm p-4">
            <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
              <span>🏥</span> Medical Conditions
            </h3>
            <div className="flex flex-wrap gap-2">
              {carePlan.conditions.map((c, i) => (
                <span key={i} className="text-xs bg-red-50 text-red-600 px-3 py-1 rounded-full font-medium">
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-4">
            <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
              <span>💊</span> Medications
            </h3>
            <div className="space-y-3">
              {carePlan.medications.map((m, i) => (
                <div key={i} className="flex justify-between items-start pb-3 border-b border-gray-100 last:border-0 last:pb-0">
                  <div>
                    <p className="font-medium text-gray-800 text-sm">{m.name}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{m.dosage}</p>
                  </div>
                  <span className="text-xs bg-teal-50 text-teal-700 px-2 py-1 rounded-full font-medium">
                    {m.time}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-4">
            <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
              <span>🍽️</span> Diet Plan
            </h3>
            <p className="text-sm text-gray-700">{carePlan.diet}</p>
          </div>

          <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4">
            <h3 className="font-bold text-amber-800 mb-2 flex items-center gap-2">
              <span>⚠️</span> Special Instructions
            </h3>
            <p className="text-sm text-amber-700">{carePlan.special}</p>
          </div>

          <button className="w-full bg-teal-600 text-white py-3 rounded-xl font-medium active:scale-95 transition-transform">
            Update Notes
          </button>
        </div>
      )}

      {activeTab === 'notes' && (
        <div className="p-4 space-y-3">
          <button className="w-full bg-teal-600 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 active:scale-95 transition-transform">
            <span className="text-lg">📝</span>
            Add New Note
          </button>

          {notes.map(note => (
            <div key={note.id} className="bg-white rounded-2xl shadow-sm p-4">
              <p className="text-xs text-teal-600 font-medium mb-2">{note.date}</p>
              <p className="text-sm text-gray-700">{note.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}