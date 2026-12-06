import { useState } from 'react'
import { Activity, Bell, BedDouble, Box, Camera, Check, ChevronRight, Clock3, CreditCard, Eye, HeartPulse, Home, Info, Languages, LifeBuoy, MapPin, Pencil, Phone, Plus, Search, ShieldCheck, ShoppingBag, UserRound, Wind, X } from 'lucide-react'
import remzyLogo from '../assets/remzy-logo.png'
import VerifyPartner from './VerifyPartner'

const products = [
  { id: 'nursing', category: 'care', name: 'Nursing care', detail: 'Registered nurse · from ₹499/hour', price: 'From ₹499/hour', icon: HeartPulse, iconTone: 'bg-teal-50 text-teal-500', available: true },
  { id: 'physio', category: 'care', name: 'Physiotherapy', detail: 'Mobility support · from ₹599/visit', price: 'From ₹599/visit', icon: Activity, iconTone: 'bg-emerald-50 text-emerald-600', available: true },
  { id: 'wound-care', category: 'care', name: 'Wound dressing', detail: 'Skilled dressing at home', price: 'From ₹399/visit', icon: ShieldCheck, iconTone: 'bg-rose-50 text-rose-500', available: true },
  { id: 'wheelchair', category: 'equipment', name: 'Wheelchair', detail: 'Manual chair · daily rental', price: 'From ₹250/day', icon: UserRound, iconTone: 'bg-blue-50 text-blue-500', available: true },
  { id: 'bed', category: 'equipment', name: 'Hospital bed', detail: 'Adjustable home-care bed', price: 'From ₹800/day', icon: BedDouble, iconTone: 'bg-orange-50 text-orange-500', available: true },
  { id: 'oxygen', category: 'equipment', name: 'Oxygen cylinder', detail: 'Home oxygen cylinder rental', price: 'From ₹350/day', icon: Wind, iconTone: 'bg-purple-50 text-purple-500', available: true },
]

const completedTasks = ['Blood pressure check', 'Morning medication', 'Assisted morning walk']
const partnerTasks = ['Blood pressure check · 8:15 AM', 'Morning medication · 8:30 AM', 'Assisted morning walk · 9:00 AM']

export default function ClientDashboard({ user, onLogout, initialTab = 'home', initialHasActiveBooking = true }) {
  const [tab, setTab] = useState(initialTab)
  const [hasActiveBooking, setHasActiveBooking] = useState(initialHasActiveBooking)
  const [storeCategory, setStoreCategory] = useState('equipment')
  const [storeSearch, setStoreSearch] = useState('')
  const [elderMode, setElderMode] = useState(false)
  const [panel, setPanel] = useState('')
  const [showSos, setShowSos] = useState(false)
  const [bookingItem, setBookingItem] = useState(null)
  const [bookingDate, setBookingDate] = useState('')
  const [notice, setNotice] = useState('')
  const profileName = user?.full_name?.trim().includes(' ') ? user.full_name.trim() : 'Ananya Sharma'
  const profilePhone = user?.contact_no ? `+91 ${user.contact_no}` : '+91 9876543210'
  const notify = (message) => {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 3500)
  }

  const openBooking = (product) => {
    setBookingItem(product)
    setBookingDate('')
    setPanel('booking')
  }

  const confirmBooking = (event) => {
    event.preventDefault()
    setPanel('')
    notify(`Booking request for ${bookingItem.name} received`)
    setBookingItem(null)
  }

  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'store', icon: ShoppingBag, label: 'Store' },
    { id: 'tasks', icon: Check, label: 'Tasks' },
    { id: 'profile', icon: UserRound, label: 'Profile' },
  ]
  const profileSettings = [
    { label: 'Payment Methods', icon: CreditCard },
    { label: 'Notification Settings', icon: Bell },
    { label: 'Language', icon: Languages },
    { label: 'Help & Support', icon: LifeBuoy },
    { label: 'About Remzy', icon: Info },
  ]
  const visibleProducts = products.filter((product) => {
    const searchTerm = storeSearch.trim().toLowerCase()
    return product.category === storeCategory && (!searchTerm || `${product.name} ${product.detail}`.toLowerCase().includes(searchTerm))
  })

  return (
    <div className="min-h-screen bg-gray-100">
      <div className={`max-w-md mx-auto min-h-screen bg-[#F8F9FA] shadow-2xl relative overflow-hidden pb-28 text-[#18312c] ${elderMode ? 'text-lg' : ''}`}>
        {!panel && !['home', 'store'].includes(tab) && (
          <header className="flex items-center justify-between px-4 pb-3 pt-4">
            <img src={remzyLogo} alt="Remzy Health Made Eazy" className="h-10 w-auto max-w-[190px] object-contain object-left" />
            <button type="button" onClick={() => notify('You are all caught up')} aria-label="Notifications" className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#18312c] shadow-sm ring-1 ring-black/5"><Bell size={19} /></button>
          </header>
        )}

        {panel === 'verify-partner' ? (
          <VerifyPartner
            onBack={() => setPanel('')}
            onVerified={() => setPanel('partner-details')}
            onError={(message) => { setPanel(''); notify(message) }}
          />
        ) : panel === 'partner-details' ? (
          <main className="px-5 pt-3">
            <button type="button" onClick={() => setPanel('')} className="mb-5 text-sm font-semibold text-teal-800">← Back to home</button>
            <section className="rounded-2xl border border-[#dce5e0] bg-white p-5">
              <p className="text-xs font-bold tracking-wide text-teal-800">VERIFIED CARE PARTNER</p>
              <div className="mt-4 flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#e8f2ed] text-3xl" aria-hidden="true">👩🏽</div>
                <div>
                  <h1 className="text-xl font-semibold">Sunita Sharma</h1>
                  <p className="mt-1 text-sm text-[#71837c]">Care Partner · REMZY-123</p>
                </div>
              </div>
              <a href="tel:+917550123456" className="mt-5 block rounded-xl bg-teal-800 px-4 py-3 text-center text-sm font-semibold text-white">Call care partner · +91 75501 23456</a>
            </section>
            <section className="mt-5 rounded-2xl border border-[#dce5e0] bg-white p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-semibold">Today's submitted tasks</h2>
                  <p className="mt-1 text-xs text-[#71837c]">Read-only care record</p>
                </div>
                <span className="rounded-full bg-[#e8f2ed] px-3 py-1 text-xs font-medium text-teal-900">3 submitted</span>
              </div>
              <ul className="mt-4 divide-y divide-[#edf1ee]">
                {partnerTasks.map((task) => <li key={task} className="flex gap-3 py-3 text-sm"><span className="font-bold text-teal-700" aria-hidden="true">✓</span>{task}</li>)}
              </ul>
            </section>
          </main>
        ) : panel === 'booking' && bookingItem ? (
          <main className="px-5 pt-3">
            <button type="button" onClick={() => setPanel('')} className="mb-5 text-sm font-semibold text-teal-800">← Back to store</button>
            <section className="rounded-2xl border border-[#dce5e0] bg-white p-5">
              <p className="text-xs font-bold tracking-wide text-teal-800">BOOKING REQUEST</p>
              <h1 className="mt-2 text-2xl font-semibold">{bookingItem.name}</h1>
              <p className="mt-2 text-sm text-[#71837c]">{bookingItem.detail}</p>
              <form onSubmit={confirmBooking} className="mt-6">
                <label htmlFor="booking-date" className="text-sm font-medium">Preferred date</label>
                <input id="booking-date" type="date" required min={new Date().toISOString().slice(0, 10)} value={bookingDate} onChange={(event) => setBookingDate(event.target.value)} className="mt-2 w-full rounded-xl border border-[#d4dfd9] bg-white px-4 py-3 text-base focus:border-teal-700 focus:outline-none" />
                <button type="submit" className="mt-5 w-full rounded-xl bg-teal-800 px-4 py-3 font-semibold text-white">Confirm booking</button>
              </form>
            </section>
          </main>
        ) : (
          <>
            <main className="px-5 pt-2">
              {tab === 'home' && (
                <div className="pb-4">
                  <header className="px-4 pb-4 pt-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0D9488] text-white"><Plus size={24} strokeWidth={2.5} /></span>
                      <div className="min-w-0 flex-1">
                        <h1 className="text-[17px] font-bold text-gray-900">Good morning, Ananya</h1>
                        <p className="text-[11px] text-gray-500">Tuesday, 24 June</p>
                      </div>
                      <button type="button" onClick={() => notify('You are all caught up')} aria-label="Notifications" className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-gray-700 shadow-sm ring-1 ring-gray-100">
                        <Bell size={18} />
                        <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#0D9488] ring-2 ring-white" />
                      </button>
                    </div>
                    <div className="mt-2 flex justify-end">
                      <button type="button" onClick={() => setHasActiveBooking((active) => !active)} className="text-[10px] font-medium text-[#0D9488]">
                        {hasActiveBooking ? 'Switch to New User' : 'Switch to Existing User'}
                      </button>
                    </div>
                  </header>

                  <div className="space-y-3 px-4">
                    <section className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-3.5 shadow-sm">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F0FDFA] text-xs font-bold text-[#0D9488]">AS</span>
                        <div>
                          <p className="text-[10px] font-bold text-gray-500">CARE FOR</p>
                          <p className="mt-0.5 text-sm font-semibold text-gray-900">Anil Sharma</p>
                        </div>
                      </div>
                      <ChevronRight size={19} className="shrink-0 text-gray-400" />
                    </section>

                    <section className="flex items-center justify-between rounded-2xl border border-teal-100/50 bg-[#F0FDFA] p-4">
                      <div className="flex min-w-0 items-center gap-3">
                        <Eye size={20} className="shrink-0 text-[#0D9488]" />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-gray-900">Elder Mode</p>
                          <p className="text-[10px] text-gray-500">Comfortable, larger controls</p>
                        </div>
                      </div>
                      <button type="button" role="switch" aria-checked={elderMode} onClick={() => setElderMode((current) => !current)} aria-label="Toggle Elder Mode" className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${elderMode ? 'bg-[#0D9488]' : 'bg-gray-300'}`}>
                        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${elderMode ? 'translate-x-[22px]' : 'translate-x-0.5'}`} />
                      </button>
                    </section>

                    {hasActiveBooking ? (
                      <section>
                        <div className="mb-2 flex items-center justify-between">
                          <h2 className="text-[15px] font-bold text-gray-900">Care in progress</h2>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F0FDFA] px-2.5 py-1 text-[10px] font-semibold text-[#0D9488]"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#0D9488]" />LIVE</span>
                        </div>
                        <article className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                          <div className="flex items-center gap-3">
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F0FDFA] text-sm font-bold text-[#0D9488]">PN</span>
                            <div className="min-w-0 flex-1">
                              <h3 className="text-sm font-bold text-gray-900">Priya Nair</h3>
                              <p className="mt-0.5 text-[11px] text-gray-500">Registered Nurse · 4.9 ★</p>
                              <p className="mt-1 flex items-center gap-1 text-[10px] font-medium text-emerald-700"><ShieldCheck size={13} />ID &amp; background verified</p>
                            </div>
                            <a href="tel:+917550123456" aria-label="Call Priya Nair" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F0FDFA] text-[#0D9488]"><Phone size={18} /></a>
                          </div>
                          <div className="mt-4 flex items-center justify-between gap-2 rounded-xl bg-gray-50 p-3">
                            <span className="flex min-w-0 items-center gap-2 text-[11px] text-gray-600"><Clock3 size={16} className="shrink-0 text-gray-500" />Today, 8:00 AM - 8:00 PM</span>
                            <span className="shrink-0 text-[11px] font-bold text-[#0D9488]">4h 10m left</span>
                          </div>
                          <button type="button" onClick={() => setPanel('verify-partner')} className="mt-3 flex w-full items-center justify-between text-xs font-semibold text-[#0D9488]">
                            View care activity <ChevronRight size={16} />
                          </button>
                        </article>
                      </section>
                    ) : (
                      <section className="flex flex-col items-center rounded-2xl border border-gray-100 bg-white px-5 py-6 text-center shadow-sm">
                        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F0FDFA] text-[#0D9488]"><ShieldCheck size={28} /></span>
                        <h2 className="mt-3 text-sm font-semibold text-gray-900">No active care right now.</h2>
                        <p className="mt-1 max-w-[15rem] text-xs leading-5 text-gray-500">Book a care partner or rent equipment to get started.</p>
                        <button type="button" onClick={() => setTab('store')} className="mt-4 rounded-xl bg-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white">Browse Store</button>
                      </section>
                    )}

                    <section>
                      <div className="mb-2 flex items-center justify-between">
                        <h2 className="text-sm font-bold text-gray-900">Quick actions</h2>
                        <button type="button" onClick={() => setTab('store')} className="text-[11px] font-semibold text-[#0D9488]">View all</button>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <button type="button" onClick={() => { setStoreCategory('care'); setStoreSearch(''); setTab('store') }} className="flex min-h-28 flex-col items-start justify-between rounded-2xl border border-gray-100 bg-white p-3.5 text-left shadow-sm">
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F0FDFA] text-[#0D9488]"><Plus size={20} /></span>
                          <span><span className="block text-sm font-semibold text-gray-900">Book care</span><span className="mt-0.5 block text-[10px] text-gray-500">At your home</span></span>
                        </button>
                        <button type="button" onClick={() => { setStoreCategory('equipment'); setStoreSearch(''); setTab('store') }} className="flex min-h-28 flex-col items-start justify-between rounded-2xl border border-gray-100 bg-white p-3.5 text-left shadow-sm">
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 text-orange-500"><Box size={19} /></span>
                          <span><span className="block text-sm font-semibold text-gray-900">Rent equipment</span><span className="mt-0.5 block text-[10px] text-gray-500">Delivered fast</span></span>
                        </button>
                      </div>
                    </section>

                    <section className="flex items-center gap-3 rounded-xl border border-[#DCFCE7] bg-[#F0FDF4] p-3.5">
                      <ShieldCheck size={20} className="shrink-0 text-green-600" />
                      <div><p className="text-xs font-bold text-gray-900">Everything is on track</p><p className="mt-0.5 text-[10px] text-gray-500">All scheduled tasks are completed.</p></div>
                    </section>
                  </div>

                  <div className="pointer-events-none fixed bottom-24 left-1/2 z-30 flex w-full max-w-md -translate-x-1/2 justify-end px-6">
                    <button type="button" onClick={() => setShowSos(true)} aria-label="SOS Emergency" className="pointer-events-auto flex h-16 w-16 flex-col items-center justify-center rounded-full bg-[#EF4444] text-white shadow-[0_0_20px_rgba(239,68,68,0.4)]">
                      <span className="text-sm font-bold leading-4">SOS</span>
                      <span className="mt-0.5 text-[9px]">Emergency</span>
                    </button>
                  </div>
                </div>
              )}

              {tab === 'store' && (
                <div className="space-y-4 px-4 pb-4 pt-3">
                  <header className="flex items-center justify-between">
                    <img src={remzyLogo} alt="Remzy Health Made Eazy" className="h-10 w-auto max-w-[190px] object-contain object-left" />
                    <button type="button" onClick={() => notify('You are all caught up')} aria-label="Notifications" className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#18312c] shadow-sm ring-1 ring-black/5"><Bell size={18} /></button>
                  </header>

                  <label className="flex items-center gap-3 rounded-full border border-gray-200 bg-white px-4 py-3 text-sm focus-within:border-[#0D9488]">
                    <Search size={18} className="shrink-0 text-gray-400" />
                    <input type="search" value={storeSearch} onChange={(event) => setStoreSearch(event.target.value)} placeholder="Search care or equipment" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-gray-400" aria-label="Search care or equipment" />
                    {storeSearch && <button type="button" onClick={() => setStoreSearch('')} aria-label="Clear search" className="text-gray-400"><X size={17} /></button>}
                  </label>

                  <section className="relative overflow-hidden rounded-2xl bg-[#0B4A41] p-4 text-white">
                    <Plus size={128} strokeWidth={1} className="pointer-events-none absolute -right-1 -top-4 rotate-12 text-white/[0.09]" />
                    <p className="relative text-[10px] font-bold tracking-[0.16em] text-[#a9d9c7]">FIRST BOOKING</p>
                    <h2 className="relative mt-2 max-w-[19rem] text-2xl font-bold leading-tight">Care you can count on.</h2>
                    <p className="relative mt-1.5 text-xs text-[#d0e8df]">Get 15% off your first service.</p>
                    <button type="button" onClick={() => { setStoreCategory('care'); setStoreSearch('') }} className="relative mt-3 rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#0B4A41]">Explore now</button>
                  </section>

                  <div role="tablist" aria-label="Marketplace category" className="flex rounded-full bg-gray-200/60 p-1">
                    {[
                      { id: 'care', label: 'Care Services' },
                      { id: 'equipment', label: 'Equipment Rental' },
                    ].map((category) => (
                      <button key={category.id} type="button" role="tab" aria-selected={storeCategory === category.id} onClick={() => setStoreCategory(category.id)} className={`flex-1 rounded-full py-2 text-xs transition ${storeCategory === category.id ? 'bg-white shadow-sm text-[#0B4A41] font-semibold' : 'text-gray-500 font-medium'}`}>
                        {category.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <h2 className="text-sm font-semibold">{storeCategory === 'equipment' ? 'Equipment rental' : 'Care services'}</h2>
                    <span className="text-[11px] text-[#71837c]">{visibleProducts.length} items</span>
                  </div>
                  <div>
                    {visibleProducts.map((product) => (
                      <article key={product.id} className="mb-3 flex items-center justify-between rounded-2xl border border-gray-50 bg-white p-4 shadow-sm">
                        <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${product.iconTone}`} aria-hidden="true"><product.icon size={21} strokeWidth={1.8} /></span>
                        <div className="min-w-0 flex-1">
                          <h3 className="truncate text-base font-bold text-[#0B4A41]">{product.name}</h3>
                          <p className="mt-1 truncate text-xs text-gray-500">{product.detail}</p>
                        </div>
                        <div className="ml-2 flex shrink-0 flex-col items-end gap-1.5">
                          <p className="text-xs font-medium text-gray-500">{product.price}</p>
                          <button type="button" onClick={() => openBooking(product)} className="rounded-full bg-[#E6F4F1] px-4 py-1.5 text-sm font-bold text-[#0B4A41]">Book</button>
                        </div>
                      </article>
                    ))}
                    {visibleProducts.length === 0 && <p className="rounded-2xl border border-dashed border-[#dce5e0] bg-white px-4 py-8 text-center text-sm text-[#71837c]">No matching items found.</p>}
                  </div>
                </div>
              )}

              {tab === 'tasks' && (
                <section>
                  <p className="text-xs font-bold tracking-wide text-teal-800">CARE RECORD</p>
                  <h1 className="mt-2 text-2xl font-semibold">Completed tasks</h1>
                  <p className="mt-2 text-sm text-[#71837c]">Tasks recorded by your care team today.</p>
                  <ul className="mt-5 divide-y divide-[#edf1ee] rounded-2xl border border-[#dce5e0] bg-white px-5">
                    {completedTasks.map((task) => <li key={task} className="flex items-center gap-3 py-4"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e7f3e9] text-sm font-bold text-[#28633a]" aria-hidden="true">✓</span><span className="flex-1 text-sm font-medium">{task}</span><span className="text-xs font-semibold text-[#28633a]">Done</span></li>)}
                  </ul>
                </section>
              )}

              {tab === 'profile' && (
                <section className="space-y-4 px-4 pb-4">
                  <header className="pb-1 pt-2 text-center">
                    <div className="relative mx-auto h-24 w-24">
                      <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#E6F4F1] text-[#0D9488] ring-4 ring-white shadow-sm"><UserRound size={43} strokeWidth={1.5} /></div>
                      <button type="button" onClick={() => notify('Profile photo upload will be available soon')} aria-label="Edit profile photo" className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#F8F9FA] bg-[#0D9488] text-white shadow-sm"><Camera size={16} /></button>
                    </div>
                    <h1 className="mt-3 text-xl font-semibold text-[#18312c]">{profileName}</h1>
                    <p className="mt-1 text-sm text-gray-500">{profilePhone}</p>
                  </header>

                  <article className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                    <div className="flex items-center justify-between">
                      <h2 className="text-sm font-semibold text-[#18312c]">Patient details</h2>
                      <button type="button" onClick={() => notify('Patient details editing will be available soon')} aria-label="Edit patient details" className="flex h-9 w-9 items-center justify-center rounded-full text-gray-400 hover:bg-[#E6F4F1] hover:text-[#0D9488]"><Pencil size={16} /></button>
                    </div>
                    <div className="mt-2 flex items-center gap-3">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#F0F4F2] text-gray-400"><UserRound size={27} strokeWidth={1.5} /></div>
                      <div className="min-w-0">
                        <h3 className="truncate font-semibold text-[#18312c]">Anil Sharma</h3>
                        <p className="mt-0.5 text-xs text-gray-500">72y / Male <span className="px-1.5 text-gray-300">·</span> Blood group B+</p>
                      </div>
                    </div>
                    <div className="mt-4 rounded-xl bg-[#F8F9FA] p-3">
                      <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400">Primary condition</p>
                      <p className="mt-1 text-sm font-medium text-[#18312c]">Post-Stroke Hemiparesis</p>
                    </div>
                  </article>

                  <article className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                    <div className="flex items-center justify-between">
                      <h2 className="text-sm font-semibold text-[#18312c]">Saved addresses</h2>
                      <button type="button" onClick={() => notify('Address editing will be available soon')} aria-label="Edit home address" className="flex h-9 w-9 items-center justify-center rounded-full text-gray-400 hover:bg-[#E6F4F1] hover:text-[#0D9488]"><Pencil size={16} /></button>
                    </div>
                    <div className="mt-2 flex items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E6F4F1] text-[#0D9488]"><MapPin size={18} /></span>
                      <div><p className="text-xs font-medium text-gray-500">Home Address</p><p className="mt-1 text-sm leading-5 text-[#18312c]">123, MP Nagar, Bhopal</p></div>
                    </div>
                    <button type="button" onClick={() => notify('Add address will be available soon')} className="mt-4 flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#b7d9d0] text-sm font-semibold text-[#0D9488]"><Plus size={16} />Add New Address</button>
                  </article>

                  <article className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                    <h2 className="text-sm font-semibold text-[#18312c]">Emergency contact</h2>
                    <div className="mt-3 flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F1F5F3] text-gray-500"><ShieldCheck size={18} /></span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-[#18312c]">Rahul Sharma <span className="font-normal text-gray-500">· Son</span></p>
                        <p className="mt-1 text-xs text-gray-500">+91 9999988888</p>
                      </div>
                      <a href="tel:+919999988888" aria-label="Call Rahul Sharma" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF7EF] text-[#258451]"><Phone size={17} /></a>
                    </div>
                  </article>

                  <article className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                    {profileSettings.map((setting, index) => {
                      const Icon = setting.icon
                      return (
                        <button key={setting.label} type="button" onClick={() => notify(`${setting.label} will be available soon`)} className={`flex min-h-12 w-full items-center gap-3 px-4 py-3 text-left ${index < profileSettings.length - 1 ? 'border-b border-gray-100' : ''}`}>
                          <Icon size={18} strokeWidth={1.8} className="text-[#0D9488]" />
                          <span className="flex-1 text-sm font-medium text-[#273a34]">{setting.label}</span>
                          <ChevronRight size={17} className="text-gray-400" />
                        </button>
                      )
                    })}
                  </article>

                  <button type="button" onClick={onLogout} className="min-h-12 w-full rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-100">Sign Out</button>
                </section>
              )}
            </main>
          </>
        )}

        {!panel && (
          <nav aria-label="Client navigation" className="fixed bottom-0 left-1/2 z-20 w-full max-w-md -translate-x-1/2 border-t border-gray-200 bg-white px-2 pb-[max(env(safe-area-inset-bottom),0.5rem)] pt-2">
            <div className="grid grid-cols-4">
              {navItems.map((item) => {
                const Icon = item.icon
                return (
                  <button key={item.id} type="button" onClick={() => setTab(item.id)} aria-current={tab === item.id ? 'page' : undefined} className={`flex min-h-14 flex-col items-center justify-center gap-0.5 text-xs ${tab === item.id ? 'font-semibold text-[#0D9488]' : 'text-gray-400'}`}>
                    <Icon size={19} strokeWidth={tab === item.id ? 2.2 : 1.8} aria-hidden="true" />{item.label}
                  </button>
                )
              })}
            </div>
          </nav>
        )}

      </div>

      {showSos && <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-5" role="presentation"><section role="alertdialog" aria-modal="true" aria-labelledby="sos-title" className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl"><h2 id="sos-title" className="text-lg font-semibold">Call emergency services?</h2><p className="mt-2 text-sm leading-6 text-[#61756e]">If you need immediate help, you can call India's emergency number 112.</p><div className="mt-5 flex gap-3"><button type="button" onClick={() => setShowSos(false)} className="flex-1 rounded-xl border border-[#d4dfd9] px-4 py-3 text-sm font-semibold">Cancel</button><a href="tel:112" onClick={() => setShowSos(false)} className="flex-1 rounded-xl bg-[#b83c36] px-4 py-3 text-center text-sm font-semibold text-white">Call 112</a></div></section></div>}

      {notice && <div role="status" className={`fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-xl px-4 py-3 text-sm font-medium text-white shadow-lg ${notice === 'Invalid Partner ID' ? 'bg-[#a33932]' : 'bg-[#18312c]'}`}>{notice}</div>}
    </div>
  )
}