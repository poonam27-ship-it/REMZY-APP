import { useState } from 'react'

export default function Chat({ onBack, onNavigate }) {
  const [messages, setMessages] = useState([
    { id: 1, from: 'admin', text: 'Hello! Aaj ka schedule ready hai. Koi problem ho toh batao.', time: '10:00 AM' },
    { id: 2, from: 'me', text: 'Thank you sir, main check karti hun.', time: '10:02 AM' },
    { id: 3, from: 'admin', text: 'Shift 9 AM se start hai — Mrs. Gupta ka address bhej diya hai.', time: '10:05 AM' },
  ])
  const [input, setInput] = useState('')

  const sendMessage = () => {
    if (!input.trim()) return
    const now = new Date()
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    setMessages([...messages, {
      id: messages.length + 1,
      from: 'me',
      text: input,
      time: timeStr,
    }])
    setInput('')
  }

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto flex flex-col">
      <div className="bg-white px-4 pt-6 pb-3 flex items-center gap-3 border-b border-gray-100">
        <button onClick={onBack} className="text-gray-600 text-lg">←</button>
        <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center text-white text-sm font-bold">R</div>
        <div className="flex-1">
          <h1 className="text-base font-bold text-gray-800">Remzy Support</h1>
          <p className="text-xs text-green-600 flex items-center gap-1">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            Online
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3 pb-24">
        {messages.map(m => (
          <div key={m.id} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[75%] rounded-2xl px-4 py-2 ${
              m.from === 'me'
                ? 'bg-teal-600 text-white rounded-br-sm'
                : 'bg-white text-gray-800 shadow-sm rounded-bl-sm'
            }`}>
              <p className="text-sm">{m.text}</p>
              <p className={`text-[10px] mt-1 ${m.from === 'me' ? 'text-teal-100' : 'text-gray-400'}`}>
                {m.time}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-100 p-3">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Type message..."
            className="flex-1 px-4 py-2.5 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          <button
            onClick={sendMessage}
            className="w-11 h-11 bg-teal-600 rounded-full flex items-center justify-center text-white active:scale-95 transition-transform"
          >
            ➤
          </button>
        </div>
      </div>
    </div>
  )
}