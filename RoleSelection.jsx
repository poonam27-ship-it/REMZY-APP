import { useState } from 'react'
import { ArrowRight, Briefcase, LogIn, UserPlus, X } from 'lucide-react'
import remzyLogo from '../assets/remzy-logo.png'

const roles = [
  {
    id: 'client',
    title: 'I need care',
    detail: 'Manage your care, bookings, and family updates',
    icon: '⌂',
  },
  {
    id: 'partner',
    title: 'I provide care',
    detail: 'Manage your shifts, patients, and care tasks',
    icon: '＋',
  },
]

export default function RoleSelection({ onSelectRole }) {
  const [selectedRole, setSelectedRole] = useState(null)

  const continueAs = (accountType) => {
    onSelectRole(selectedRole, accountType)
    setSelectedRole(null)
  }

  return (
    <main className="min-h-screen bg-[#f4f7f5] px-5 py-10 text-[#18312c] sm:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-5xl flex-col justify-between">
        <header className="flex items-center justify-start gap-3">
          <img src={remzyLogo} alt="Remzy Logo" className="h-16 w-auto max-w-[300px] object-contain" />
        </header>

        <section className="mx-auto w-full max-w-3xl py-16">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-teal-800">Care that comes home</p>
          <h1 className="mt-4 max-w-xl text-4xl font-semibold leading-tight sm:text-5xl">A better day starts with the right care.</h1>
          <p className="mt-4 max-w-lg text-base leading-7 text-[#61756e]">Choose how you use Remzy. Your care and workspaces stay tailored to you.</p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {roles.map((role) => (
              <button
                key={role.id}
                type="button"
                onClick={() => setSelectedRole(role.id)}
                className="group min-h-48 rounded-2xl border border-[#d9e4de] bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-teal-700 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8f2ed] text-2xl text-teal-900" aria-hidden="true">{role.icon}</span>
                <span className="mt-6 block text-lg font-semibold">{role.title}</span>
                <span className="mt-2 block text-sm leading-6 text-[#61756e]">{role.detail}</span>
                <span className="mt-4 block text-sm font-semibold text-teal-800">Continue <span aria-hidden="true">→</span></span>
              </button>
            ))}
          </div>

          <p className="mt-8 text-sm text-[#61756e]">Already have an account? Choose your account type to sign in.</p>
        </section>

        <footer className="flex flex-wrap justify-between gap-3 border-t border-[#dce5e0] pt-5 text-xs text-[#71837c]">
          <span>Remzy Home Health Care · Bhopal</span>
          <span>Private, dependable care at home</span>
        </footer>
      </div>

      {selectedRole && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center"
          onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedRole(null) }}
        >
          <section role="dialog" aria-modal="true" aria-labelledby="role-sheet-title" className="w-full max-w-md rounded-t-3xl bg-white p-6 text-[#18312c] shadow-2xl sm:rounded-3xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">{selectedRole === 'client' ? 'Client access' : 'Care Partner access'}</p>
                <h2 id="role-sheet-title" className="mt-1 text-xl font-semibold">{selectedRole === 'client' ? 'How would you like to continue?' : 'Welcome to Remzy Care'}</h2>
                <p className="mt-1 text-sm text-[#71837c]">Choose the option that fits you.</p>
              </div>
              <button type="button" onClick={() => setSelectedRole(null)} aria-label="Close" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f3f6f4] text-[#61756e]"><X size={18} /></button>
            </div>

            <div className="mt-6 space-y-3">
              <button type="button" onClick={() => continueAs('existing')} className="flex min-h-[72px] w-full items-center gap-3 rounded-2xl border border-[#dce6df] bg-white p-4 text-left transition hover:border-teal-700 hover:bg-[#f7fbf9] focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-700">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6F4F1] text-[#0D9488]"><LogIn size={19} /></span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold">Existing {selectedRole === 'client' ? 'Client' : 'Partner'} - Sign In</span>
                  <span className="mt-1 block text-xs text-[#71837c]">Continue to your account</span>
                </span>
                <ArrowRight size={17} className="shrink-0 text-[#0D9488]" />
              </button>

              <button type="button" onClick={() => continueAs('new')} className="flex min-h-[72px] w-full items-center gap-3 rounded-2xl border border-[#dce6df] bg-white p-4 text-left transition hover:border-teal-700 hover:bg-[#f7fbf9] focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-700">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6F4F1] text-[#0D9488]">{selectedRole === 'client' ? <UserPlus size={19} /> : <Briefcase size={19} />}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold">New {selectedRole === 'client' ? 'Client - Book a Service' : 'Partner - Find Jobs'}</span>
                  <span className="mt-1 block text-xs text-[#71837c]">{selectedRole === 'client' ? 'Explore care and equipment' : 'Set availability and browse jobs'}</span>
                </span>
                <ArrowRight size={17} className="shrink-0 text-[#0D9488]" />
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  )
}