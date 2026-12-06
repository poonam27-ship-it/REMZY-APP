function Welcome({ onGetStarted }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-500 to-purple-600 flex flex-col items-center justify-center p-6">
      <div className="text-center mb-8">
        <div className="text-7xl mb-4">🏥</div>
        <h1 className="text-4xl font-bold text-white mb-2">Remzy</h1>
        <p className="text-blue-100 text-sm">Home Health Care</p>
      </div>

      <div className="text-center mb-12">
        <h2 className="text-2xl font-bold text-white mb-4">
          Care Partner<br />Workforce App
        </h2>
        <p className="text-blue-100 text-base">
          Work → Care → Verify → Learn<br />
          Earn → Grow → Support
        </p>
      </div>

      <button
        onClick={onGetStarted}
        className="w-full max-w-xs bg-white text-blue-600 font-bold py-4 rounded-xl shadow-lg hover:bg-blue-50 transition"
      >
        Get Started
      </button>

      <p className="text-blue-100 text-xs mt-8 text-center">
        Better Care. Brighter Lives.
      </p>
    </div>
  )
}

export default Welcome