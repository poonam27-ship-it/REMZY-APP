import { useState } from 'react'

function Availability({ onBack }) {
  const [slots, setSlots] = useState([
    { day: 'Monday', time: '08:00 AM - 06:00 PM', active: true },
    { day: 'Tuesday', time: '08:00 AM - 06:00 PM', active: true },
    { day: 'Wednesday', time: '08:00 AM - 06:00 PM', active: true },
    { day: 'Thursday', time: '08:00 AM - 06:00 PM', active: true },
    { day: 'Friday', time: '08:00 AM - 06:00 PM', active: true },
    { day: 'Saturday', time: '09:00 AM - 05:00 PM', active: true },
    { day: 'Sunday', time: 'Off', active: false },
  ])

  const toggleSlot = (index) => {
    const newSlots = [...slots]
    newSlots[index].active = !newSlots[index].active
    setSlots(newSlots)
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      <header className="bg-blue-600 text-white p-4 shadow-md">
        <div className="max-w-md mx-auto flex justify-between items-center">
          <h1 className="text-lg font-bold">Set Your Availability</h1>
          <button
            onClick={onBack}
            className="text-sm bg-blue-700 px-3 py-1 rounded-lg hover:bg-blue-800"
          >
            ← Back
          </button>
        </div>
      </header>

      <main className="max-w-md mx-auto p-4">
        <p className="text-xs text-gray-500 mb-3">
          Let us know when you are available for work
        </p>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          {slots.map((slot, index) => (
            <div
              key={slot.day}
              className={`flex items-center justify-between p-4 ${
                index !== slots.length - 1 ? 'border-b border-gray-100' : ''
              }`}
            >
              <div>
                <p className="font-semibold text-gray-800 text-sm">
                  {slot.day}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">{slot.time}</p>
              </div>

              {/* Toggle Switch */}
              <button
                onClick={() => toggleSlot(index)}
                className={`relative w-12 h-6 rounded-full transition ${
                  slot.active ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition ${
                    slot.active ? 'left-6' : 'left-0.5'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>

        <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold mt-4 hover:bg-blue-700 transition">
          Save
        </button>
      </main>
    </div>
  )
}

export default Availability