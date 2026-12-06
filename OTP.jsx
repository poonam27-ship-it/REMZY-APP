import { useState, useRef, useEffect } from 'react'
import axios from 'axios'

export default function OTP({ username, contactNo, token, user, onVerify, onBack }) {
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [timer, setTimer] = useState(30)
  const [resendDisabled, setResendDisabled] = useState(true)
  const inputRefs = useRef([])

  // Timer countdown
  useEffect(() => {
    if (timer > 0) {
      const t = setTimeout(() => setTimer(timer - 1), 1000)
      return () => clearTimeout(t)
    } else {
      setResendDisabled(false)
    }
  }, [timer])

  const handleChange = (index, value) => {
    if (!/^\d*$/.test(value)) return

    const newOtp = [...otp]
    newOtp[index] = value.slice(-1)
    setOtp(newOtp)

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleVerify = async () => {
    const otpCode = otp.join('')
    if (otpCode.length !== 6) {
      setError('6-digit OTP daalein')
      return
    }

    setLoading(true)
    setError('')

    try {
      // Verify OTP with backend
      await axios.post('http://localhost:8000/api/v1/auth/verify-otp', {
        contact_no: contactNo,
        otp: otpCode,
      })

      // Success — go to dashboard
      onVerify({ username, token, user })

    } catch (err) {
      setError(err.response?.data?.detail || 'Invalid OTP. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleResend = async () => {
    setTimer(30)
    setResendDisabled(true)
    setOtp(['', '', '', '', '', ''])
    setError('')

    try {
      await axios.post('http://localhost:8000/api/v1/auth/send-otp', {
        contact_no: contactNo,
        username,
      })
      alert('OTP resent successfully!')
    } catch (err) {
      setError('Failed to resend OTP')
    }
  }

  // Auto-verify when 6 digits entered
  useEffect(() => {
    if (otp.join('').length === 6) {
      handleVerify()
    }
  }, [otp])

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-600 via-teal-500 to-teal-700 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-white rounded-2xl mx-auto flex items-center justify-center text-3xl mb-3">
            📱
          </div>
          <h1 className="text-2xl font-bold text-white">OTP Verification</h1>
          <p className="text-teal-100 text-sm mt-2">
            6-digit code bheja gaya hai
          </p>
          <p className="text-white font-bold mt-1">+91 {contactNo}</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-6">
          {/* OTP Inputs */}
          <div className="flex justify-between gap-2 mb-6">
            {otp.map((digit, i) => (
              <input
                key={i}
                ref={(el) => (inputRefs.current[i] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                className="w-12 h-14 text-center text-xl font-bold border-2 border-gray-200 rounded-xl focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-200 bg-gray-50"
              />
            ))}
          </div>

          {/* Error */}
          {error && (
            <div className="bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl p-3 mb-4">
              {error}
            </div>
          )}

          {/* Verify Button */}
          <button
            onClick={handleVerify}
            disabled={loading || otp.join('').length !== 6}
            className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-xl font-medium active:scale-95 transition-all disabled:opacity-50"
          >
            {loading ? 'Verifying...' : 'Verify OTP'}
          </button>

          {/* Resend */}
          <div className="text-center mt-4 text-sm">
            {resendDisabled ? (
              <p className="text-gray-500">
                Resend OTP in <span className="text-teal-600 font-bold">{timer}s</span>
              </p>
            ) : (
              <button
                onClick={handleResend}
                className="text-teal-600 font-medium"
              >
                Resend OTP
              </button>
            )}
          </div>

          {/* Change Number */}
          <div className="text-center mt-3">
            <button
              onClick={onBack}
              className="text-gray-500 text-sm"
            >
              ← Change number
            </button>
          </div>

          {/* Test Hint */}
          <div className="mt-6 bg-teal-50 border border-teal-100 rounded-xl p-3 text-center">
            <p className="text-xs text-teal-700 font-medium">
              💡 Test OTP: <span className="font-bold">123456</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}