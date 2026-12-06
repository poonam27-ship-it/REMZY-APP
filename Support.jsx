import { useState } from 'react'

export default function Support({ onBack, onNavigate }) {
  const [openFaq, setOpenFaq] = useState(null)

  const faqs = [
    { q: 'Salary kab aayegi?', a: 'Har mahine ki 5 tariq ko salary credit hoti hai. 7 tariq tak na aaye toh support se contact karein.' },
    { q: 'Leave kaise apply karein?', a: 'Leave page pe jao → "Apply for Leave" button click karo → dates select karo → reason likho → submit karo.' },
    { q: 'Replacement kaise maangein?', a: 'Replacement page se request bhejein. Admin approve karega aur doosra partner assign hoga.' },
    { q: 'Attendance bhool gayi toh?', a: 'Attendance page pe jao → "Regularize" option use karo → reason likho → submit karo.' },
    { q: 'Client ka address kaise milega?', a: 'My Workday page pe aaj ki duty pe click karo — client ka pura address dikhega.' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto pb-24">
      <div className="bg-white px-4 pt-6 pb-2 flex items-center justify-between border-b border-gray-100">
        <button onClick={onBack} className="text-gray-600 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-800">Support</h1>
        <div className="w-9 h-9 rounded-full bg-teal-500 flex items-center justify-center text-white text-sm font-bold">PS</div>
      </div>

      <div className="p-4">
        <a href="tel:112" className="block bg-gradient-to-r from-red-500 to-red-600 text-white rounded-2xl p-5 text-center shadow-md active:scale-95 transition-transform">
          <p className="text-4xl mb-1">🚨</p>
          <p className="font-bold text-lg">Emergency</p>
          <p className="text-sm opacity-90">Tap to call 112</p>
        </a>
      </div>

      <div className="px-4 grid grid-cols-2 gap-3">
        <a href="tel:+911234567890" className="bg-white rounded-2xl shadow-sm p-4 text-center active:scale-95 transition-transform">
          <p className="text-3xl mb-1">📞</p>
          <p className="text-sm font-medium text-gray-800">Call Office</p>
        </a>
        <a href="mailto:support@remzy.in" className="bg-white rounded-2xl shadow-sm p-4 text-center active:scale-95 transition-transform">
          <p className="text-3xl mb-1">✉️</p>
          <p className="text-sm font-medium text-gray-800">Email Us</p>
        </a>
      </div>

      <div className="p-4">
        <h2 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
          <span>❓</span> Frequently Asked Questions
        </h2>
        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full text-left p-4 flex items-center justify-between"
              >
                <span className="font-medium text-gray-800 text-sm pr-2">{faq.q}</span>
                <span className="text-teal-600 text-xl flex-shrink-0">{openFaq === i ? '−' : '+'}</span>
              </button>
              {openFaq === i && (
                <div className="px-4 pb-4 text-sm text-gray-600 border-t border-gray-100 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="p-4">
        <button className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 active:scale-95">
          <span>💬</span> Chat with Support
        </button>
      </div>

      <p className="text-center text-xs text-gray-400 pb-4">
        Remzy Home Health Care · Bhopal
      </p>
    </div>
  )
}