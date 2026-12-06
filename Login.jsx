import { useState } from 'react'

export default function Login({ role = 'partner', onBack, onLoginSuccess }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [contactNo, setContactNo] = useState('')
  const [error, setError] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    setError('')

    if (!username.trim() || !password.trim() || !contactNo.trim()) {
      setError('Please fill in all fields.')
      return
    }

    onLoginSuccess?.({ username: username.trim(), contactNo: contactNo.trim(), role, isMock: true })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-600 via-teal-500 to-teal-700 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-6">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-2xl font-bold text-teal-800 shadow-sm" aria-label="Remzy">R</div>
          <p className="text-teal-100 text-sm">{role === 'client' ? 'Client account' : 'Care Partner account'} · Demo access</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-6">
          <p className="mb-4 rounded-xl bg-teal-50 p-3 text-sm text-teal-900">Demo mode: enter any details to open the dashboard. Nothing is sent to a server.</p>
          <form onSubmit={handleLogin} className="space-y-4">

            {/* Username */}
            <div>
              <label className="text-sm font-medium text-gray-700">Username / Partner ID</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="w-full mt-1 p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 bg-gray-50"
              />
            </div>

            {/* Password */}
            <div>
              <label className="text-sm font-medium text-gray-700">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full mt-1 p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 bg-gray-50"
              />
            </div>

            {/* Contact No. */}
            <div>
              <label className="text-sm font-medium text-gray-700">Contact Number</label>
              <div className="flex mt-1">
                <span className="bg-gray-100 border border-r-0 border-gray-200 rounded-l-xl px-3 py-3 text-gray-600 font-medium">
                  +91
                </span>
                <input
                  type="tel"
                  value={contactNo}
                  onChange={(e) => setContactNo(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="9876543210"
                  maxLength={10}
                  className="flex-1 p-3 border border-gray-200 rounded-r-xl focus:outline-none focus:ring-2 focus:ring-teal-500 bg-gray-50"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">Used for this demo session only.</p>
            </div>

            {/* Remember + Forgot */}
            <div className="flex justify-between items-center text-sm">
              <label className="flex items-center gap-2 text-gray-600">
                <input type="checkbox" className="rounded" />
                Remember Me
              </label>
              <button type="button" className="text-teal-600 font-medium">
                Forgot Password?
              </button>
            </div>

            {/* Error */}
            {error && (
              <div className="bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl p-3">
                {error}
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-xl font-medium active:scale-95 transition-all disabled:opacity-50"
            >
              {role === 'partner' ? 'Continue as Care Partner' : 'Continue to Client Dashboard'}
            </button>
          </form>

          {/* Footer */}
          <div className="text-center mt-6 text-sm">
            <p className="text-gray-500">
              Need help? <span className="text-teal-600 font-medium">Contact Support</span>
            </p>
            {onBack && <button type="button" onClick={onBack} className="mt-3 text-teal-700 font-medium">Choose a different account type</button>}
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-teal-100 mt-4">
          Remzy Home Health Care · Bhopal
        </p>
      </div>
    </div>
  )
}