import { useState } from 'react'
import { Briefcase, BriefcaseBusiness, MapPin } from 'lucide-react'

const patient = {
  name: 'Smt. Rajeshwari Devi',
  age: 72,
  condition: 'Diabetes care · post-surgery recovery',
  area: 'Arera Colony, Bhopal',
  address: 'B-214, Arera Colony, Bhopal, Madhya Pradesh',
}

const careTasks = [
  'Morning medication',
  'Blood pressure check',
  'Assisted morning walk',
  'Breakfast and hydration',
]

const jobOpportunities = [
  { id: 'mp-nagar', title: 'Urgent: Elderly Care needed in MP Nagar', shift: '12 Hours Shift', pay: '₹15,000/month', area: 'MP Nagar, Bhopal', urgent: true },
  { id: 'arera', title: 'Post-surgery home care', shift: '8 Hours Shift', pay: '₹12,500/month', area: 'Arera Colony, Bhopal', urgent: false },
  { id: 'kolar', title: 'Senior companion care', shift: 'Day Shift', pay: '₹10,000/month', area: 'Kolar Road, Bhopal', urgent: false },
]

function PageHeader({ eyebrow, title, detail }) {
  return (
    <header className="bg-gradient-to-br from-teal-800 via-teal-700 to-emerald-700 px-5 pb-6 pt-6 text-white">
      <p className="text-xs font-semibold text-teal-100">{eyebrow}</p>
      <h1 className="mt-2 text-2xl font-semibold">{title}</h1>
      {detail && <p className="mt-1 text-sm text-teal-100">{detail}</p>}
    </header>
  )
}

function MiniMap({ compact = false }) {
  return (
    <div
      aria-label={`Mock map showing ${patient.address}`}
      className={`relative isolate overflow-hidden rounded-2xl border border-[#dce6df] bg-[#e7efe6] ${compact ? 'h-40' : 'h-52'}`}
    >
      <div className="absolute -left-8 top-8 h-5 w-[130%] rotate-[22deg] rounded-full bg-white/90" />
      <div className="absolute -left-8 top-24 h-4 w-[130%] -rotate-[18deg] rounded-full bg-white/90" />
      <div className="absolute left-12 -top-8 h-[150%] w-4 rotate-[28deg] rounded-full bg-white/90" />
      <div className="absolute right-16 -top-8 h-[150%] w-5 -rotate-[30deg] rounded-full bg-white/90" />
      <div className="absolute left-5 top-5 h-8 w-16 rounded-lg bg-[#cde2c9]" />
      <div className="absolute bottom-5 right-5 h-10 w-20 rounded-lg bg-[#cde2c9]" />
      <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
        <span className="flex h-9 w-9 items-center justify-center rounded-full border-4 border-white bg-teal-800 text-sm text-white shadow-md" aria-hidden="true">●</span>
        <span className="mt-1 rounded-md bg-white px-2 py-1 text-[11px] font-semibold text-[#18312c] shadow-sm">Patient location</span>
      </div>
      <span className="absolute bottom-3 left-3 rounded-lg bg-white/90 px-2.5 py-1.5 text-[11px] font-medium text-[#52665e]">{patient.area}</span>
    </div>
  )
}

function AvailabilityToggle({ isOnline, onToggle }) {
  return (
    <section className="flex items-center justify-between gap-4 rounded-2xl border border-[#dce6df] bg-white p-4 shadow-sm">
      <div>
        <p className="text-sm font-semibold text-[#18312c]">Availability</p>
        <p className={`mt-1 text-xs font-medium ${isOnline ? 'text-emerald-700' : 'text-[#71837c]'}`}>{isOnline ? 'Online · Ready for opportunities' : 'Offline'}</p>
      </div>
      <button type="button" role="switch" aria-checked={isOnline} aria-label="Toggle availability" onClick={onToggle} className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${isOnline ? 'bg-teal-700' : 'bg-gray-300'}`}>
        <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${isOnline ? 'translate-x-6' : 'translate-x-1'}`} />
      </button>
    </section>
  )
}

function JobOpportunities({ appliedJobs, onApply, mode = 'apply', onAccept }) {
  return (
    <section>
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-[#18312c]">Job Opportunities</h2>
          <p className="mt-1 text-xs text-[#71837c]">Care work near you</p>
        </div>
        <span className="rounded-full bg-[#e7f3e9] px-2.5 py-1 text-xs font-semibold text-[#28633a]">{jobOpportunities.length} jobs</span>
      </div>
      <div className="space-y-3">
        {jobOpportunities.map((job) => {
          const applied = mode === 'apply' && appliedJobs.includes(job.id)
          return (
            <article key={job.id} className="rounded-2xl border border-[#e4ebe6] bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  {job.urgent && <span className="mb-2 inline-flex rounded-full bg-rose-50 px-2 py-1 text-[10px] font-semibold text-rose-600">Urgent</span>}
                  <h3 className="text-sm font-semibold leading-5 text-[#18312c]">{job.title}</h3>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e5f2ec] text-teal-800"><BriefcaseBusiness size={17} /></span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#71837c]">
                <span className="inline-flex items-center gap-1"><MapPin size={13} />{job.area}</span>
                <span>{job.shift}</span>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[#edf1ee] pt-3">
                <p className="text-sm font-bold text-teal-800">{job.pay}</p>
                <button type="button" disabled={applied} onClick={() => mode === 'accept' ? onAccept(job) : onApply(job)} className="min-h-9 rounded-xl bg-teal-800 px-4 text-xs font-semibold text-white disabled:bg-emerald-100 disabled:text-emerald-800">
                  {mode === 'accept' ? 'Accept Job' : applied ? 'Applied' : 'Apply'}
                </button>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function HomeTab({ onOpenTab, completedTasks, hasActiveAssignment, onToggleAssignment, isOnline, onToggleOnline, appliedJobs, onApply }) {
  const stats = [
    { label: 'CARE POINTS', value: '2,340', note: '+45 this week' },
    { label: 'MONTHLY SHIFTS', value: '24', note: '100% attendance' },
    { label: 'RATING', value: '4.9', note: 'Top rated partner' },
  ]

  return (
    <>
      <header className={`bg-gradient-to-br from-teal-800 via-teal-700 to-emerald-700 px-5 pt-6 text-white ${hasActiveAssignment ? 'pb-20' : 'pb-7'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg font-bold text-teal-800">R</span>
            <div>
              <p className="text-sm font-semibold">Remzy Care</p>
              <p className="text-xs text-teal-100">CARE PARTNER · BHOPAL</p>
            </div>
          </div>
          <button type="button" onClick={onToggleAssignment} className="rounded-full border border-white/30 bg-white/10 px-2.5 py-2 text-[10px] font-semibold text-white">
            {hasActiveAssignment ? 'Switch to New Partner' : 'Switch to Existing'}
          </button>
        </div>
        <p className="mt-6 text-sm text-teal-100">{hasActiveAssignment ? 'Good morning' : 'Care Partner · Bhopal'}</p>
        <h1 className="mt-1 text-2xl font-semibold">Sunita Sharma</h1>
        <p className="mt-1 text-sm text-teal-100">{hasActiveAssignment ? 'Your care work, all in one place.' : 'Find your next care opportunity.'}</p>
        {hasActiveAssignment && (
          <div className="mt-5 grid grid-cols-3 gap-2">
            {stats.map((stat) => (
              <div key={stat.label} className="min-w-0 rounded-2xl border border-white/20 bg-white/10 p-3">
                <p className="text-[10px] font-semibold leading-tight text-teal-100">{stat.label}</p>
                <p className="mt-2 text-xl font-bold">{stat.value}</p>
                <p className="mt-1 text-[10px] leading-tight text-teal-100">{stat.note}</p>
              </div>
            ))}
          </div>
        )}
      </header>

      <div className={`${hasActiveAssignment ? '-mt-12' : 'pt-4'} space-y-4 px-4`}>
        {!hasActiveAssignment && (
          <>
            <AvailabilityToggle isOnline={isOnline} onToggle={onToggleOnline} />
            <section className="flex flex-col items-center rounded-2xl border border-[#e4ebe6] bg-white px-5 py-6 text-center shadow-sm">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e5f2ec] text-teal-800"><BriefcaseBusiness size={26} /></span>
              <h2 className="mt-3 text-sm font-semibold text-[#18312c]">No active assignments.</h2>
              <p className="mt-1 max-w-[16rem] text-xs leading-5 text-[#71837c]">{isOnline ? 'Waiting for new opportunities.' : 'You are currently offline.'}</p>
            </section>
            <JobOpportunities appliedJobs={appliedJobs} onApply={onApply} />
          </>
        )}
        {hasActiveAssignment && (
          <>
        <section className="rounded-2xl border border-[#e4ebe6] bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-teal-800">TODAY'S DUTY</p>
              <h2 className="mt-2 text-lg font-semibold text-[#18312c]">{patient.name}</h2>
              <p className="mt-1 text-sm text-[#71837c]">{patient.age} years · {patient.condition}</p>
            </div>
            <span className="rounded-full bg-[#e7f3e9] px-2.5 py-1 text-xs font-semibold text-[#28633a]">Active</span>
          </div>
          <p className="mt-3 text-sm text-[#52665e]">⌖ {patient.area} · 8:00 AM–8:00 PM</p>
          <div className="mt-4 grid grid-cols-2 divide-x divide-[#e9efeb] border-y border-[#e9efeb] py-3">
            <div className="pr-3">
              <p className="text-lg font-semibold text-teal-800">09:02 AM</p>
              <p className="mt-0.5 text-xs text-[#71837c]">Check-in time</p>
            </div>
            <div className="pl-4">
              <p className="text-lg font-semibold text-teal-800">{completedTasks.length}/4</p>
              <p className="mt-0.5 text-xs text-[#71837c]">Tasks completed</p>
            </div>
          </div>
          <button type="button" onClick={() => onOpenTab('workday')} className="mt-3 w-full rounded-xl py-2 text-left text-sm font-semibold text-teal-800">Open today's workday <span aria-hidden="true">→</span></button>
        </section>

        <section aria-label="Quick actions">
          <h2 className="mb-3 text-sm font-semibold text-[#52665e]">Quick actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <button type="button" onClick={() => onOpenTab('attendance')} className="flex min-h-20 items-center gap-3 rounded-2xl border border-[#dce6df] bg-white p-4 text-left shadow-sm">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e5f2ec] text-xl" aria-hidden="true">⏱</span>
              <span><span className="block text-sm font-semibold">Clock In</span><span className="mt-1 block text-xs text-[#71837c]">Attendance</span></span>
            </button>
            <button type="button" onClick={() => onOpenTab('workday')} className="flex min-h-20 items-center gap-3 rounded-2xl border border-[#dce6df] bg-white p-4 text-left shadow-sm">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e9f1e7] text-xl" aria-hidden="true">✓</span>
              <span><span className="block text-sm font-semibold">Care Tasks</span><span className="mt-1 block text-xs text-[#71837c]">Today's work</span></span>
            </button>
          </div>
        </section>
          </>
        )}
      </div>
    </>
  )
}

function Workday({ completedTasks, onToggleTask, hasActiveAssignment, isOnline, onToggleOnline, appliedJobs, onApply }) {
  if (!hasActiveAssignment) {
    return (
      <>
        <PageHeader eyebrow="LOOKING FOR WORK" title="Job opportunities" detail="Choose a care assignment near you." />
        <main className="space-y-4 px-4 py-4">
          <AvailabilityToggle isOnline={isOnline} onToggle={onToggleOnline} />
          <JobOpportunities appliedJobs={appliedJobs} onApply={onApply} />
        </main>
      </>
    )
  }

  return (
    <>
      <PageHeader eyebrow="THURSDAY · TODAY'S SHIFT" title="Your workday" detail="8:00 AM–8:00 PM · Home visit" />
      <main className="space-y-4 px-4 py-4">
        <section className="rounded-2xl border border-[#e4ebe6] bg-white p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-teal-800">CURRENT PATIENT</p>
              <h2 className="mt-2 text-lg font-semibold text-[#18312c]">{patient.name}</h2>
              <p className="mt-1 text-sm text-[#71837c]">{patient.age} years old</p>
            </div>
            <span className="rounded-full bg-[#e7f3e9] px-2.5 py-1 text-xs font-semibold text-[#28633a]">On shift</span>
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-[#e9efeb] pt-4 text-sm">
            <div><dt className="text-xs text-[#71837c]">Condition</dt><dd className="mt-1 font-medium text-[#18312c]">{patient.condition}</dd></div>
            <div><dt className="text-xs text-[#71837c]">Area</dt><dd className="mt-1 font-medium text-[#18312c]">{patient.area}</dd></div>
          </dl>
        </section>

        <section className="rounded-2xl border border-[#e4ebe6] bg-white p-4">
          <div className="mb-3 flex items-center justify-between">
            <div><h2 className="font-semibold text-[#18312c]">Patient location</h2><p className="mt-1 text-xs text-[#71837c]">Mock map · Bhopal</p></div>
            <span className="text-lg" aria-hidden="true">⌖</span>
          </div>
          <MiniMap />
          <p className="mt-3 text-xs text-[#71837c]">{patient.address}</p>
        </section>

        <section className="rounded-2xl border border-[#e4ebe6] bg-white p-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-[#18312c]">Care tasks</h2>
            <span className="text-xs font-medium text-teal-800">{completedTasks.length}/{careTasks.length} done</span>
          </div>
          <div className="mt-2 divide-y divide-[#edf1ee]">
            {careTasks.map((task) => {
              const complete = completedTasks.includes(task)
              return (
                <label key={task} className="flex min-h-12 items-center gap-3 py-2 text-sm text-[#52665e]">
                  <input type="checkbox" checked={complete} onChange={() => onToggleTask(task)} className="h-4 w-4 accent-teal-800" />
                  <span className={complete ? 'text-[#71837c]' : ''}>{task}</span>
                </label>
              )
            })}
          </div>
        </section>
      </main>
    </>
  )
}

function Attendance({ onCheckIn, checkedIn, hasActiveAssignment, onFindJobs }) {
  const [withinRadius, setWithinRadius] = useState(true)
  const [photoCaptured, setPhotoCaptured] = useState(false)

  if (!hasActiveAssignment) {
    return (
      <>
        <PageHeader eyebrow="SHIFT ATTENDANCE" title="Attendance" />
        <main className="px-4 py-4">
          <section className="rounded-2xl border border-[#dce6df] bg-white p-5 text-center shadow-sm">
            <h2 className="text-lg font-semibold text-[#18312c]">No active shifts</h2>
            <p className="mt-2 text-sm leading-6 text-[#71837c]">You need to accept a job first to mark attendance and check in.</p>
            <button type="button" onClick={onFindJobs} className="mt-5 min-h-11 rounded-xl bg-teal-800 px-5 text-sm font-semibold text-white">Find Jobs</button>
          </section>
        </main>
      </>
    )
  }

  const captureAndCheckIn = () => {
    if (!withinRadius) return
    setPhotoCaptured(true)
    onCheckIn()
  }

  return (
    <>
      <PageHeader eyebrow="SHIFT ATTENDANCE" title="Clock in" detail="Verify your location and capture a check-in photo." />
      <main className="space-y-4 px-4 py-4">
        <section className={`rounded-2xl border p-4 ${withinRadius ? 'border-[#b9dec1] bg-[#edf7ef]' : 'border-[#efc5c1] bg-[#fff0ee]'}`} aria-live="polite">
          <div className="flex items-center gap-3">
            <span className={`flex h-10 w-10 items-center justify-center rounded-full text-lg font-bold ${withinRadius ? 'bg-[#d6efdb] text-[#28633a]' : 'bg-[#f8d8d5] text-[#a33932]'}`} aria-hidden="true">{withinRadius ? '✓' : '!'}</span>
            <div>
              <p className={`font-semibold ${withinRadius ? 'text-[#28633a]' : 'text-[#a33932]'}`}>{withinRadius ? 'You are within 50m radius' : 'Out of bounds'}</p>
              <p className="mt-1 text-xs text-[#61756e]">{withinRadius ? 'Location verified for your assigned patient.' : 'Move within the patient area to check in.'}</p>
            </div>
          </div>
        </section>

        <section className="overflow-hidden rounded-2xl border border-[#dce6df] bg-white">
          <div className="flex items-center justify-between border-b border-[#e9efeb] px-4 py-3">
            <div><h2 className="text-sm font-semibold text-[#18312c]">Location check</h2><p className="mt-0.5 text-xs text-[#71837c]">Mock location · {patient.area}</p></div>
            <span className="rounded-full bg-[#e7f3e9] px-2.5 py-1 text-[11px] font-semibold text-[#28633a]">GPS active</span>
          </div>
          <div className="p-3"><MiniMap compact /></div>
          <div className="px-4 pb-4">
            <p className="mb-2 text-xs font-medium text-[#71837c]">Test mock location</p>
            <div className="grid grid-cols-2 rounded-xl bg-[#f1f5f2] p-1">
              <button type="button" aria-pressed={withinRadius} onClick={() => setWithinRadius(true)} className={`min-h-10 rounded-lg px-2 text-xs font-semibold ${withinRadius ? 'bg-white text-teal-900 shadow-sm' : 'text-[#71837c]'}`}>Within 50 m</button>
              <button type="button" aria-pressed={!withinRadius} onClick={() => setWithinRadius(false)} className={`min-h-10 rounded-lg px-2 text-xs font-semibold ${!withinRadius ? 'bg-white text-[#a33932] shadow-sm' : 'text-[#71837c]'}`}>Out of bounds</button>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-[#dce6df] bg-white p-4">
          <div className="mb-3 flex items-center justify-between">
            <div><h2 className="text-sm font-semibold text-[#18312c]">Check-in photo</h2><p className="mt-1 text-xs text-[#71837c]">Camera preview (mock)</p></div>
            <span className="rounded-full bg-[#f1f5f2] px-2.5 py-1 text-xs text-[#52665e]">{photoCaptured ? 'Photo captured' : 'Camera ready'}</span>
          </div>
          <div className="relative flex h-44 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#20483f] via-[#315b4e] to-[#8aa18a]">
            <div className="absolute inset-5 rounded-xl border border-white/60" />
            <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/40" />
            <div className="relative flex flex-col items-center text-white">
              <span className="text-3xl" aria-hidden="true">◉</span>
              <span className="mt-2 text-xs font-medium">{photoCaptured ? 'Photo ready for check-in' : 'Camera preview'}</span>
            </div>
          </div>
          <button type="button" disabled={!withinRadius || checkedIn} onClick={captureAndCheckIn} className="mt-4 min-h-12 w-full rounded-xl bg-teal-800 px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-[#a8b7af]">
            {checkedIn ? 'Checked in · 09:02 AM' : photoCaptured ? 'Photo captured · Check-in complete' : 'Capture Photo & Check-In'}
          </button>
          {!withinRadius && <p className="mt-2 text-center text-xs font-medium text-[#a33932]">Check-in is unavailable while out of bounds.</p>}
        </section>
      </main>
    </>
  )
}

function Profile({ onLogout }) {
  const downloadSalarySlip = (month) => {
    const contents = [
      'REMZY HOME HEALTH CARE',
      'Salary Slip',
      'Care Partner: Sunita Sharma',
      'Partner ID: REMZY-CP-8821',
      `Pay period: ${month}`,
      'Net pay: INR 18,450.00',
      'Demo document for UI testing only.',
    ].join('\n')
    const file = new Blob([contents], { type: 'text/plain' })
    const fileUrl = URL.createObjectURL(file)
    const link = document.createElement('a')
    link.href = fileUrl
    link.download = `remzy-salary-slip-${month.toLowerCase().replace(' ', '-')}.txt`
    link.click()
    URL.revokeObjectURL(fileUrl)
  }

  return (
    <>
      <PageHeader eyebrow="CARE PARTNER ACCOUNT" title="Your profile" detail="Personal details and earnings." />
      <main className="space-y-4 px-4 py-4">
        <section className="flex items-center gap-4 rounded-2xl border border-[#e4ebe6] bg-white p-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#dcefe4] text-2xl font-semibold text-teal-900" aria-label="Sunita Sharma avatar">SS</div>
          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-semibold text-[#18312c]">Sunita Sharma</h2>
            <p className="mt-1 text-sm text-[#71837c]">ID · REMZY-CP-8821</p>
            <span className="mt-2 inline-flex rounded-full border border-[#d5dce5] bg-[#f0f3f7] px-2.5 py-1 text-xs font-semibold text-[#596579]">✦ Silver Partner</span>
          </div>
        </section>

        <section className="flex items-center gap-5 rounded-2xl border border-[#e4ebe6] bg-white p-4">
          <div className="grid h-24 w-24 shrink-0 place-items-center rounded-full" style={{ background: 'conic-gradient(#0f766e 0deg 331deg, #e6eee9 331deg 360deg)' }}>
            <div className="grid h-[74px] w-[74px] place-items-center rounded-full bg-white text-center">
              <span><strong className="block text-xl text-[#18312c]">92%</strong><span className="text-[10px] text-[#71837c]">Performance</span></span>
            </div>
          </div>
          <div><p className="font-semibold text-[#18312c]">Excellent work</p><p className="mt-1 text-sm leading-5 text-[#71837c]">Your care quality and attendance are consistently strong.</p></div>
        </section>

        <section className="rounded-2xl border border-[#e4ebe6] bg-white p-4">
          <h2 className="font-semibold text-[#18312c]">Personal information</h2>
          <dl className="mt-3 divide-y divide-[#edf1ee]">
            {[
              ['Phone', '+91 75501 23456'],
              ['Center', 'Bhopal Central'],
              ['Date of birth', '12 August 1992'],
              ['Blood group', 'O positive'],
            ].map(([label, value]) => <div key={label} className="flex justify-between gap-4 py-3 text-sm"><dt className="text-[#71837c]">{label}</dt><dd className="text-right font-medium text-[#18312c]">{value}</dd></div>)}
          </dl>
        </section>

        <section className="rounded-2xl border border-[#e4ebe6] bg-white p-4">
          <h2 className="font-semibold text-[#18312c]">Salary slips</h2>
          <p className="mt-1 text-xs text-[#71837c]">Download a demo payslip for your records.</p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {['September 2026', 'August 2026'].map((month) => <button key={month} type="button" onClick={() => downloadSalarySlip(month)} className="min-h-11 rounded-xl border border-teal-800 px-3 py-2 text-xs font-semibold text-teal-900">↓ {month}</button>)}
          </div>
        </section>

        <button type="button" onClick={onLogout} className="min-h-12 w-full rounded-xl bg-[#b83c36] px-4 py-3 text-sm font-semibold text-white hover:bg-[#9d302b]">Sign out</button>
      </main>
    </>
  )
}

export default function PartnerDashboard({ onLogout, initialHasActiveAssignment = true }) {
  const [activeTab, setActiveTab] = useState('home')
  const [completedTasks, setCompletedTasks] = useState(['Morning medication'])
  const [checkedIn, setCheckedIn] = useState(false)
  const [hasActiveAssignment, setHasActiveAssignment] = useState(initialHasActiveAssignment)
  const [isOnline, setIsOnline] = useState(false)
  const [appliedJobs, setAppliedJobs] = useState([])

  const toggleTask = (task) => {
    setCompletedTasks((current) => current.includes(task) ? current.filter((item) => item !== task) : [...current, task])
  }

  const applyToJob = (job) => {
    setAppliedJobs((current) => current.includes(job.id) ? current : [...current, job.id])
  }

  const acceptJob = () => {
    setHasActiveAssignment(true)
    setActiveTab('home')
    window.alert('Job accepted! You can now check in.')
  }

  const navigation = [
    { id: 'home', icon: '🏠', label: 'Home' },
    { id: 'workday', icon: '💼', label: 'Workday' },
    hasActiveAssignment
      ? { id: 'attendance', icon: '📅', label: 'Attendance' }
      : { id: 'opportunities', icon: <Briefcase size={20} />, label: 'Opportunities' },
    { id: 'profile', icon: '👤', label: 'Profile' },
  ]

  return (
    <div className="min-h-screen bg-[#f4f7f5] text-[#18312c]">
      <div className="mx-auto min-h-screen max-w-md bg-[#f4f7f5] pb-24 shadow-sm">
        {activeTab === 'home' && <HomeTab onOpenTab={setActiveTab} completedTasks={completedTasks} hasActiveAssignment={hasActiveAssignment} onToggleAssignment={() => setHasActiveAssignment((active) => !active)} isOnline={isOnline} onToggleOnline={() => setIsOnline((online) => !online)} appliedJobs={appliedJobs} onApply={applyToJob} />}
        {activeTab === 'workday' && <Workday completedTasks={completedTasks} onToggleTask={toggleTask} hasActiveAssignment={hasActiveAssignment} isOnline={isOnline} onToggleOnline={() => setIsOnline((online) => !online)} appliedJobs={appliedJobs} onApply={applyToJob} />}
        {activeTab === 'attendance' && <Attendance onCheckIn={() => setCheckedIn(true)} checkedIn={checkedIn} hasActiveAssignment={hasActiveAssignment} onFindJobs={() => setActiveTab('opportunities')} />}
        {activeTab === 'opportunities' && !hasActiveAssignment && (
          <>
            <PageHeader eyebrow="FIND YOUR NEXT SHIFT" title="Opportunities" detail="Choose a care assignment near you." />
            <main className="px-4 py-4">
              <JobOpportunities mode="accept" onAccept={acceptJob} />
            </main>
          </>
        )}
        {activeTab === 'profile' && <Profile onLogout={onLogout} />}

        <nav aria-label="Care Partner navigation" className="fixed inset-x-0 bottom-0 z-20 mx-auto max-w-md border-t border-[#dce6df] bg-white/95 px-1 pb-[max(env(safe-area-inset-bottom),0.5rem)] pt-2 backdrop-blur">
          <div className="relative grid grid-cols-5 items-end">
            {navigation.slice(0, 2).map((item) => (
              <button key={item.id} type="button" onClick={() => setActiveTab(item.id)} aria-current={activeTab === item.id ? 'page' : undefined} className={`flex min-h-12 flex-col items-center justify-center gap-0.5 text-[10px] ${activeTab === item.id ? 'font-semibold text-teal-900' : 'text-[#71837c]'}`}>
                <span className="text-xl leading-6" aria-hidden="true">{item.icon}</span>{item.label}
              </button>
            ))}
            <button type="button" onClick={() => setActiveTab(hasActiveAssignment ? 'attendance' : 'opportunities')} aria-label={hasActiveAssignment ? 'Clock in' : 'Find jobs'} className="relative z-10 -mt-7 mx-auto flex h-14 w-14 items-center justify-center rounded-full border-4 border-[#f4f7f5] bg-teal-800 text-3xl font-light text-white shadow-md">+</button>
            {navigation.slice(2).map((item) => (
              <button key={item.id} type="button" onClick={() => setActiveTab(item.id)} aria-current={activeTab === item.id ? 'page' : undefined} className={`flex min-h-12 flex-col items-center justify-center gap-0.5 text-[10px] ${activeTab === item.id ? 'font-semibold text-teal-900' : 'text-[#71837c]'}`}>
                <span className="flex h-6 items-center justify-center text-xl leading-6" aria-hidden="true">{item.icon}</span>{item.label}
              </button>
            ))}
          </div>
        </nav>
      </div>
    </div>
  )
}