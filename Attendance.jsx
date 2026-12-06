import { useState, useRef, useEffect } from 'react'
import MapComponent from '../component/MapComponent'

export default function Attendance({ onBack, onNavigate }) {
  const [attendanceMarked, setAttendanceMarked] = useState(false)
  const [checkInTime, setCheckInTime] = useState(null)
  const [distance, setDistance] = useState(null)
  const [isWithinRange, setIsWithinRange] = useState(false)
  const [showCamera, setShowCamera] = useState(false)
  const [capturedImage, setCapturedImage] = useState(null)
  const [cameraError, setCameraError] = useState('')

  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const streamRef = useRef(null)

  // Client location
  const clientLocation = {
    lat: 23.2599,
    lng: 77.4126,
    address: 'B-214 Arera Colony, Bhopal',
    name: 'Mrs. Anita Gupta',
  }

  // Open camera
  const openCamera = async () => {
    if (!isWithinRange) {
      alert(`Aap client se ${distance - 50} meter door hain. Pehle client ke paas jayein.`)
      return
    }

    setCameraError('')
    setShowCamera(true)

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user', // Front camera
          width: { ideal: 640 },
          height: { ideal: 480 },
        },
        audio: false,
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
    } catch (err) {
      console.error('Camera error:', err)
      if (err.name === 'NotAllowedError') {
        setCameraError('Camera permission deny ho gayi. Please allow karein.')
      } else if (err.name === 'NotFoundError') {
        setCameraError('Camera nahi mila is device pe.')
      } else {
        setCameraError('Camera open nahi ho paya.')
      }
    }
  }

  // Close camera
  const closeCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
    setShowCamera(false)
    setCameraError('')
  }

  // Capture photo
  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current
      const canvas = canvasRef.current
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      const ctx = canvas.getContext('2d')
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
      const imageData = canvas.toDataURL('image/jpeg', 0.8)
      setCapturedImage(imageData)

      // Stop camera
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop())
        streamRef.current = null
      }

      // Mark attendance
      const now = new Date()
      const timeString = now.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      })
      setCheckInTime(timeString)
      setAttendanceMarked(true)
      setShowCamera(false)
    }
  }

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop())
      }
    }
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto pb-24">
      {/* Header */}
      <div className="bg-white px-4 pt-6 pb-4 flex items-center justify-between border-b border-gray-100">
        <button onClick={onBack} className="text-gray-600 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-800">Attendance</h1>
        <div className="w-9 h-9 rounded-full bg-teal-500 flex items-center justify-center text-white text-sm font-bold">PS</div>
      </div>

      <div className="p-4 space-y-4">
        {/* Today's Status */}
        <div className="bg-gradient-to-br from-teal-700 to-teal-600 text-white rounded-2xl p-5 shadow-md">
          <p className="text-teal-100 text-xs">Today's Attendance</p>
          {attendanceMarked ? (
            <>
              <p className="text-3xl font-bold mt-1">✅ Marked</p>
              <p className="text-teal-100 text-sm mt-1">Check-in at {checkInTime}</p>
            </>
          ) : (
            <>
              <p className="text-3xl font-bold mt-1">Not Marked</p>
              <p className="text-teal-100 text-sm mt-1">Please mark your attendance</p>
            </>
          )}
        </div>

        {/* Captured Photo Preview */}
        {capturedImage && (
          <div className="bg-white rounded-2xl shadow-sm p-4">
            <h3 className="font-bold text-gray-800 mb-3">📸 Your Photo</h3>
            <img
              src={capturedImage}
              alt="Captured"
              className="w-full rounded-xl border border-gray-200"
            />
          </div>
        )}

        {/* Client Info */}
        <div className="bg-white rounded-2xl shadow-sm p-4">
          <h3 className="font-bold text-gray-800 mb-3">Today's Client</h3>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center text-2xl">👩</div>
            <div className="flex-1">
              <h4 className="font-bold text-gray-800">{clientLocation.name}</h4>
              <p className="text-xs text-gray-500 mt-0.5">📍 {clientLocation.address}</p>
            </div>
          </div>
        </div>

        {/* Map with Geofencing */}
        <div className="bg-white rounded-2xl shadow-sm p-4">
          <h3 className="font-bold text-gray-800 mb-3">📍 Location Verification</h3>
          <MapComponent
            clientLat={clientLocation.lat}
            clientLng={clientLocation.lng}
            clientName={clientLocation.name}
            maxDistance={50}
            onDistanceChange={({ distance: dist, isWithinRange: within }) => {
              setDistance(dist)
              setIsWithinRange(within)
            }}
          />
        </div>

        {/* Requirements */}
        <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4">
          <h3 className="font-bold text-amber-800 mb-2 flex items-center gap-2">
            <span>⚠️</span> Attendance Rules
          </h3>
          <ul className="text-sm text-amber-700 space-y-1">
            <li>📍 Client ke 50 meter ke andar hona zaroori</li>
            <li>📸 Camera se live photo lena hoga</li>
            <li>👔 Proper uniform pehna hona chahiye</li>
            <li>🆔 ID Card dikhna chahiye</li>
          </ul>
        </div>

        {/* Mark Attendance Button */}
        {!attendanceMarked && (
          <button
            onClick={openCamera}
            disabled={!isWithinRange}
            className={`w-full py-4 rounded-2xl font-bold text-lg transition-transform flex items-center justify-center gap-3 ${
              isWithinRange
                ? 'bg-teal-600 hover:bg-teal-700 text-white active:scale-95'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <span className="text-2xl">📸</span>
            {isWithinRange ? 'Mark Attendance' : 'Location Verify Karo'}
          </button>
        )}

        {/* Recent Records */}
        <div>
          <h3 className="text-xs font-bold text-gray-500 tracking-wide mb-3">RECENT RECORDS</h3>
          <div className="space-y-2">
            {[
              { date: 'Oct 10, 2026', inTime: '09:02 AM', outTime: '05:30 PM', status: 'Present' },
              { date: 'Oct 09, 2026', inTime: '09:15 AM', outTime: '05:00 PM', status: 'Present' },
              { date: 'Oct 08, 2026', inTime: '09:00 AM', outTime: '05:15 PM', status: 'Present' },
            ].map((record, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-sm p-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-800">{record.date}</p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {record.inTime} – {record.outTime}
                  </p>
                </div>
                <span className="text-[10px] bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                  {record.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CAMERA MODAL — REAL CAMERA */}
      {showCamera && (
        <div className="fixed inset-0 bg-black z-50 max-w-md mx-auto flex flex-col">
          {/* Header */}
          <div className="px-4 pt-6 pb-2 flex items-center justify-between">
            <button
              onClick={closeCamera}
              className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-white text-lg"
            >
              ✕
            </button>
            <h1 className="text-white font-bold">Take Photo</h1>
            <div className="w-10"></div>
          </div>

          {/* Camera Error */}
          {cameraError && (
            <div className="mx-4 mb-4 bg-red-500/20 border border-red-500/50 rounded-xl p-3">
              <p className="text-white text-sm text-center">⚠️ {cameraError}</p>
            </div>
          )}

          {/* Video Preview */}
          <div className="flex-1 flex items-center justify-center relative">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover"
            />

            {/* Overlay Frame */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-64 h-80 border-4 border-white/60 rounded-3xl"></div>
            </div>

            {/* Instructions Overlay */}
            <div className="absolute bottom-4 left-0 right-0 text-center px-4">
              <p className="text-white text-xs bg-black/50 backdrop-blur rounded-full py-2 px-4 inline-block">
                ID card aur uniform clear dikhna chahiye
              </p>
            </div>
          </div>

          {/* Capture Button */}
          <div className="pb-8 pt-4 flex justify-center bg-black">
            <button
              onClick={capturePhoto}
              className="w-20 h-20 rounded-full bg-white border-4 border-white/50 flex items-center justify-center active:scale-95 transition-transform"
            >
              <div className="w-16 h-16 rounded-full bg-white border-2 border-gray-300"></div>
            </button>
          </div>

          {/* Hidden Canvas for Capture */}
          <canvas ref={canvasRef} className="hidden" />
        </div>
      )}

      {/* SUCCESS MODAL */}
      {attendanceMarked && !showCamera && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur z-50 max-w-md mx-auto flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm text-center">
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center text-5xl mx-auto mb-4">
              ✅
            </div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">Attendance Marked!</h2>
            <p className="text-sm text-gray-500 mb-4">Aapki attendance successfully lag gayi</p>

            <div className="bg-gray-50 rounded-xl p-3 space-y-2 mb-4">
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">Date</span>
                <span className="font-bold text-gray-800">{new Date().toLocaleDateString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">Time</span>
                <span className="font-bold text-teal-700">{checkInTime}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">Distance</span>
                <span className="font-bold text-green-600">{distance}m ✅</span>
              </div>
            </div>

            <button
              onClick={() => setAttendanceMarked(false)}
              className="w-full bg-teal-600 text-white py-3 rounded-xl font-bold active:scale-95"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  )
}