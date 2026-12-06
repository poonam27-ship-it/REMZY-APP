import { useState } from 'react'

function Replacement({ onBack }) {
  const [date, setDate] = useState('')
  const [reason, setReason] = useState('')
  const [notes, setNotes] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Replacement request submitted!')
    setDate('')
    setReason('')
    setNotes('')
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      <header className="bg-blue-600 text-white p-4 shadow-md">
        <div className="max-w-md mx-auto flex justify-between items-center">
          <h1 className="text-lg font-bold">Request Replacement</h1>
          <button
            onClick={onBack}
            className="text-sm bg-blue-700 px-3 py-1 rounded-lg hover:bg-blue-800"
          >
            ← Back
          </button>
        </div>
      </header>

      <main className="max-w-md mx-auto p-4">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 mb-4">
          <p className="text-xs text-blue-800">
            Request a replacement if you are unable to attend your shift
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm p-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Reason
            </label>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select Reason</option>
              <option value="sick">Sick Leave</option>
              <option value="emergency">Emergency</option>
              <option value="personal">Personal Reason</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Additional Notes
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows="3"
              placeholder="Optional"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
          >
            Submit Request
          </button>
        </form>

        <button className="w-full text-blue-600 text-sm font-medium py-3 mt-2">
          View My Requests
        </button>
      </main>
    </div>
  )
}

export default Replacement