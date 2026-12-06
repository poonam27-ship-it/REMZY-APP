import { useState } from 'react'

export default function Verify({ onBack, onNavigate }) {
  const [activeTab, setActiveTab] = useState('documents')
  
  const documents = [
    { id: 1, name: 'ID Proof (Aadhaar)', status: 'uploaded', date: 'Sep 20, 2026', icon: '🆔' },
    { id: 2, name: 'Address Proof', status: 'uploaded', date: 'Sep 20, 2026', icon: '🏠' },
    { id: 3, name: 'Medical Certificate', status: 'pending', date: 'Not uploaded', icon: '🏥' },
    { id: 4, name: 'Training Certificate', status: 'uploaded', date: 'Sep 15, 2026', icon: '🎓' },
  ]

  const tasks = [
    { id: 1, name: 'Patient care verification', status: 'verified', date: 'Sep 25, 2026' },
    { id: 2, name: 'Medication administration check', status: 'verified', date: 'Sep 24, 2026' },
    { id: 3, name: 'Hygiene compliance', status: 'pending', date: 'Pending' },
    { id: 4, name: 'Safety protocols review', status: 'verified', date: 'Sep 22, 2026' },
  ]

  const tabs = [
    { id: 'documents', label: 'Documents' },
    { id: 'tasks', label: 'Tasks' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto pb-24">
      <div className="bg-white px-4 pt-6 pb-2 flex items-center justify-between border-b border-gray-100">
        <button onClick={onBack} className="text-gray-600 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-800">Verify</h1>
        <div className="w-9 h-9 rounded-full bg-teal-500 flex items-center justify-center text-white text-sm font-bold">PS</div>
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

      {activeTab === 'documents' && (
        <div className="p-4 space-y-3">
          <button className="w-full bg-teal-600 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 active:scale-95 transition-transform">
            <span className="text-lg">📤</span>
            Upload New Document
          </button>

          {documents.map(doc => (
            <div key={doc.id} className="bg-white rounded-2xl shadow-sm p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                  {doc.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-800 text-sm">{doc.name}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{doc.date}</p>
                </div>
                <span className={`text-[10px] px-2 py-1 rounded-full font-medium ${
                  doc.status === 'uploaded'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {doc.status === 'uploaded' ? '✓ Uploaded' : 'Pending'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'tasks' && (
        <div className="p-4 space-y-3">
          {tasks.map(task => (
            <div key={task.id} className="bg-white rounded-2xl shadow-sm p-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  task.status === 'verified' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
                }`}>
                  {task.status === 'verified' ? '✓' : '⏳'}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-800 text-sm">{task.name}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{task.date}</p>
                </div>
                <span className={`text-[10px] px-2 py-1 rounded-full font-medium ${
                  task.status === 'verified'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {task.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}