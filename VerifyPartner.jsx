import { useState } from 'react'
import { ArrowLeft, BadgeCheck, CreditCard, ShieldCheck, UserRound } from 'lucide-react'

export default function VerifyPartner({ onBack, onVerified, onError }) {
  const [partnerId, setPartnerId] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (partnerId.trim().toUpperCase() === 'REMZY-123') {
      onVerified?.()
      return
    }
    onError?.('Invalid Partner ID')
  }

  return (
    <main className="min-h-screen bg-[#F9FAFB] px-4 pb-8 pt-5 text-[#18312c]">
      <div className="mx-auto max-w-md">
        <header className="flex items-center gap-3">
          <button type="button" onClick={onBack} aria-label="Go back" className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#18312c] shadow-sm ring-1 ring-black/5">
            <ArrowLeft size={19} />
          </button>
          <div>
            <h1 className="text-base font-semibold">Care Partner ID</h1>
            <p className="mt-0.5 text-xs text-[#71837c]">Verify before viewing</p>
          </div>
        </header>

        <section className="mt-8 text-center">
          <div className="relative mx-auto flex h-44 w-64 max-w-full -rotate-2 flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#0D9488] to-[#14584f] p-5 text-left text-white shadow-xl shadow-teal-900/15">
            <div className="absolute -right-7 -top-9 h-32 w-32 rounded-full border-[18px] border-white/10" />
            <div className="relative flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-lg font-bold text-teal-800">R</span>
              <span className="text-[10px] font-semibold tracking-[0.14em] text-teal-50">CARE PARTNER</span>
            </div>
            <div className="relative flex items-end justify-between">
              <div>
                <p className="text-xs text-teal-100">REMZY VERIFIED</p>
                <p className="mt-1 text-sm font-semibold">REMZY-123</p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15"><UserRound size={25} /></div>
            </div>
          </div>
          <div className="mx-auto -mt-4 flex h-10 w-10 items-center justify-center rounded-full border-4 border-[#F9FAFB] bg-white text-teal-700 shadow-sm">
            <CreditCard size={18} />
          </div>
        </section>

        <section className="mt-7">
          <h2 className="text-center text-2xl font-semibold tracking-normal">Verify your care partner</h2>
          <p className="mx-auto mt-3 max-w-sm text-center text-sm leading-6 text-[#71837c]">Enter the ID shown on your care partner's Remzy badge to unlock their profile and care activity.</p>

          <form onSubmit={handleSubmit} className="mt-7">
            <label htmlFor="partner-id" className="mb-2 block text-sm font-semibold">Care Partner ID</label>
            <div className="flex h-14 items-center gap-3 rounded-2xl border border-[#dce5e0] bg-white px-4 shadow-sm focus-within:border-teal-600 focus-within:ring-2 focus-within:ring-teal-600/10">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E6F4F1] text-sm font-bold text-[#0D9488]">R</span>
              <input id="partner-id" type="text" value={partnerId} onChange={(event) => setPartnerId(event.target.value)} placeholder="E.G. REMZY-123" autoCapitalize="characters" required className="min-w-0 flex-1 bg-transparent text-sm font-medium uppercase tracking-normal outline-none placeholder:text-[#9aa8a1]" />
            </div>
            <p className="mt-2 text-xs text-[#71837c]">Prototype tip: use <span className="font-semibold text-teal-800">REMZY-123</span></p>
            <button type="submit" className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#0D9488] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2">
              <ShieldCheck size={18} /> Verify partner
            </button>
          </form>
        </section>

        <aside className="mt-8 flex gap-3 rounded-2xl border border-[#d7eee3] bg-[#ECF8F1] p-4 text-left">
          <BadgeCheck size={19} className="mt-0.5 shrink-0 text-[#26845b]" />
          <p className="text-xs leading-5 text-[#496a59]">Your safety comes first. We verify every partner's identity, training, and background.</p>
        </aside>
      </div>
    </main>
  )
}