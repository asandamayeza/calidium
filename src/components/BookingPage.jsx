import { useState } from 'react'
import { services } from '../data/services'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

const TIME_SLOTS = [
  '09:00', '10:00', '11:00', '12:00', '13:00',
  '14:00', '15:00', '16:00', '17:00',
]

const CLOSED_DAYS = [0, 1] // Sunday, Monday

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate()
}
function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay()
}

export default function BookingPage({ preselected, navigate }) {
  const today = new Date()
  const [step, setStep] = useState(1)
  const [selectedService, setSelectedService] = useState(preselected)
  const [calYear, setCalYear] = useState(today.getFullYear())
  const [calMonth, setCalMonth] = useState(today.getMonth())
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTime, setSelectedTime] = useState(null)
  const [agreedPolicies, setAgreedPolicies] = useState(false)
  const [policiesOpen, setPoliciesOpen] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', instagram: '' })
  const [submitted, setSubmitted] = useState(false)

  const totalDays = getDaysInMonth(calYear, calMonth)
  const firstDay = getFirstDayOfMonth(calYear, calMonth)
  const cells = Array.from({ length: firstDay + totalDays }, (_, i) =>
    i < firstDay ? null : new Date(calYear, calMonth, i - firstDay + 1)
  )

  const isDateDisabled = (d) => {
    const day = d.getDay()
    const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate())
    return CLOSED_DAYS.includes(day) || d < todayMidnight
  }

  const priceNum = selectedService
    ? parseInt(selectedService.price.replace('R', '')) || 0
    : 0
  const deposit = priceNum > 0 ? Math.ceil(priceNum * 0.5) : 0

  if (submitted) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center px-6 text-center pt-24"
        style={{ background: 'linear-gradient(135deg, #fdf8f6, #f8ede8)' }}
      >
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
          style={{ background: '#b8953a' }}
        >
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path d="M8 16l6 6 10-12" stroke="#fdf8f6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2
          className="mb-3"
          style={{ fontFamily: "'Playfair Display', Georgia, serif", color: '#2c1f14', fontSize: '2rem', fontWeight: 700 }}
        >
          Booking Confirmed
        </h2>
        <p className="mb-2 text-sm" style={{ color: '#6b4f3a', fontFamily: "'Montserrat', system-ui, sans-serif" }}>
          Thank you, {form.name}! Your slot is secured.
        </p>
        <p className="mb-8 text-xs" style={{ color: '#8a6245', fontFamily: "'Montserrat', system-ui, sans-serif" }}>
          A confirmation will be sent to {form.email}. Please remember to drop off your hair 3 days before your appointment.
        </p>
        <button
          onClick={() => navigate('home')}
          className="px-8 py-3 text-xs font-bold uppercase tracking-[0.18em]"
          style={{ background: '#b8953a', color: '#fdf8f6', fontFamily: "'Montserrat', system-ui, sans-serif", borderRadius: '2px' }}
        >
          Back to Home
        </button>
      </div>
    )
  }

  return (
    <div
      className="min-h-screen pt-24 pb-16 px-6"
      style={{ background: 'linear-gradient(135deg, #fdf8f6 0%, #f8ede8 100%)' }}
    >
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] mb-2" style={{ color: '#b8953a', fontFamily: "'Montserrat', system-ui, sans-serif" }}>
            Booking
          </p>
          <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", color: '#2c1f14', fontSize: '2.2rem', fontWeight: 700 }}>
            Reserve Your Slot
          </h1>
        </div>

        {/* Step indicators */}
        <div className="flex items-center justify-center gap-0 mb-10">
          {(['Date & Time', 'Confirm', 'Details']).map((label, i) => {
            const s = (i + 1)
            const active = step === s
            const done = step > s
            return (
              <div key={label} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold mb-1 transition-all duration-200"
                    style={{
                      background: done ? '#b8953a' : active ? '#2c1f14' : 'transparent',
                      border: '2px solid ' + (done || active ? (done ? '#b8953a' : '#2c1f14') : '#d4a574'),
                      color: done || active ? '#fdf8f6' : '#8a6245',
                      fontFamily: "'Montserrat', system-ui, sans-serif",
                    }}
                  >
                    {done ? '✓' : s}
                  </div>
                  <span className="text-xs font-medium" style={{ color: active ? '#2c1f14' : '#8a6245', fontFamily: "'Montserrat', system-ui, sans-serif" }}>
                    {label}
                  </span>
                </div>
                {i < 2 && <div className="w-16 h-px mx-3 mb-5" style={{ background: step > s ? '#b8953a' : '#d4a574' }} />}
              </div>
            )
          })}
        </div>

        {/* Steps */}
        {step === 1 && (
          <StepOne
            services={services}
            selectedService={selectedService}
            setSelectedService={setSelectedService}
            calYear={calYear} calMonth={calMonth}
            setCalYear={setCalYear} setCalMonth={setCalMonth}
            cells={cells} today={today}
            selectedDate={selectedDate} setSelectedDate={setSelectedDate}
            selectedTime={selectedTime} setSelectedTime={setSelectedTime}
            isDateDisabled={isDateDisabled}
            onNext={() => setStep(2)}
          />
        )}
        {step === 2 && (
          <StepTwo
            selectedService={selectedService}
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            agreedPolicies={agreedPolicies}
            setAgreedPolicies={setAgreedPolicies}
            policiesOpen={policiesOpen}
            setPoliciesOpen={setPoliciesOpen}
            onBack={() => setStep(1)}
            onNext={() => setStep(3)}
          />
        )}
        {step === 3 && (
          <StepThree
            selectedService={selectedService}
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            deposit={deposit}
            priceNum={priceNum}
            form={form}
            setForm={setForm}
            onBack={() => setStep(2)}
            onSubmit={() => setSubmitted(true)}
          />
        )}
      </div>
    </div>
  )
}

// ─── Step 1: Date & Time ──────────────────────────────────────────────────────

function StepOne({
  services, selectedService, setSelectedService,
  calYear, calMonth, setCalYear, setCalMonth,
  cells, today, selectedDate, setSelectedDate,
  selectedTime, setSelectedTime, isDateDisabled, onNext,
}) {
  const prevMonth = () => {
    if (calMonth === 0) { setCalYear((y) => y - 1); setCalMonth(11) }
    else setCalMonth((m) => m - 1)
  }
  const nextMonth = () => {
    if (calMonth === 11) { setCalYear((y) => y + 1); setCalMonth(0) }
    else setCalMonth((m) => m + 1)
  }

  const canProceed = selectedService && selectedDate && selectedTime

  return (
    <div
      className="rounded-sm p-8"
      style={{ background: '#fdf8f6', border: '1px solid rgba(228,191,176,0.5)', boxShadow: '0 4px 24px rgba(44,31,20,0.07)' }}
    >
      {/* Service selector */}
      <div className="mb-8">
        <label className="block text-xs font-semibold uppercase tracking-[0.15em] mb-3" style={{ color: '#2c1f14', fontFamily: "'Montserrat', system-ui, sans-serif" }}>
          Select Service
        </label>
        <select
          value={selectedService?.id || ''}
          onChange={(e) => {
            const s = services.find((sv) => sv.id === e.target.value)
            setSelectedService(s || null)
          }}
          className="w-full px-4 py-3 text-sm border outline-none focus:ring-2"
          style={{
            fontFamily: "'Montserrat', system-ui, sans-serif",
            color: '#2c1f14',
            background: '#fdf8f6',
            borderColor: 'rgba(184,149,58,0.4)',
            borderRadius: '2px',
            appearance: 'none',
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23b8953a' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'right 14px center',
          }}
        >
          <option value="">— Choose a service —</option>
          {['Installation', 'Wig Services', 'Other Services', 'Nail Services'].map((cat) => (
            <optgroup key={cat} label={cat}>
              {services.filter((s) => s.category === cat).map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} — {s.price}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>

      {/* Calendar */}
      <div className="mb-8">
        <label className="block text-xs font-semibold uppercase tracking-[0.15em] mb-3" style={{ color: '#2c1f14', fontFamily: "'Montserrat', system-ui, sans-serif" }}>
          Select Date
        </label>
        <div className="border rounded-sm overflow-hidden" style={{ borderColor: 'rgba(184,149,58,0.3)' }}>
          {/* Month nav */}
          <div className="flex items-center justify-between px-4 py-3" style={{ background: '#f8ede8', borderBottom: '1px solid rgba(184,149,58,0.2)' }}>
            <button onClick={prevMonth} className="p-1 transition-opacity hover:opacity-60">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 12L6 8l4-4" stroke="#2c1f14" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <span style={{ fontFamily: "'Playfair Display', Georgia, serif", color: '#2c1f14', fontSize: '1rem', fontWeight: 600 }}>
              {MONTHS[calMonth]} {calYear}
            </span>
            <button onClick={nextMonth} className="p-1 transition-opacity hover:opacity-60">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 4l4 4-4 4" stroke="#2c1f14" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>

          {/* Day headers */}
          <div className="grid grid-cols-7 px-3 pt-3 pb-1">
            {DAYS.map((d) => (
              <div key={d} className="text-center text-xs font-semibold py-1" style={{ color: '#8a6245', fontFamily: "'Montserrat', system-ui, sans-serif" }}>
                {d}
              </div>
            ))}
          </div>

          {/* Cells */}
          <div className="grid grid-cols-7 px-3 pb-3 gap-y-1">
            {cells.map((date, i) => {
              if (!date) return <div key={i} />
              const disabled = isDateDisabled(date)
              const selected = selectedDate?.toDateString() === date.toDateString()
              const isToday = today.toDateString() === date.toDateString()
              return (
                <button
                  key={i}
                  disabled={disabled}
                  onClick={() => setSelectedDate(date)}
                  className="relative w-9 h-9 mx-auto flex items-center justify-center text-xs font-medium rounded-full transition-all duration-150"
                  style={{
                    fontFamily: "'Montserrat', system-ui, sans-serif",
                    background: selected ? '#b8953a' : isToday ? '#f0d9d0' : 'transparent',
                    color: selected ? '#fdf8f6' : disabled ? '#d4a574' : '#2c1f14',
                    cursor: disabled ? 'not-allowed' : 'pointer',
                    opacity: disabled ? 0.4 : 1,
                    fontWeight: selected || isToday ? 700 : 400,
                  }}
                >
                  {date.getDate()}
                  {isToday && !selected && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full" style={{ background: '#b8953a' }} />
                  )}
                </button>
              )
            })}
          </div>

          {/* Closed notice */}
          <div className="px-4 pb-3 flex items-center gap-2 text-xs" style={{ color: '#8a6245', fontFamily: "'Montserrat', system-ui, sans-serif" }}>
            <span className="w-2 h-2 rounded-full" style={{ background: '#d4a574', display: 'inline-block' }} />
            Closed Sundays &amp; Mondays
          </div>
        </div>
      </div>

      {/* Time slots */}
      {selectedDate && (
        <div className="mb-8">
          <label className="block text-xs font-semibold uppercase tracking-[0.15em] mb-3" style={{ color: '#2c1f14', fontFamily: "'Montserrat', system-ui, sans-serif" }}>
            Select Time
          </label>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
            {TIME_SLOTS.map((t) => {
              const isSelected = selectedTime === t
              const isPast = selectedDate.toDateString() === today.toDateString() && parseInt(t) <= today.getHours()
              return (
                <button
                  key={t}
                  disabled={isPast}
                  onClick={() => setSelectedTime(t)}
                  className="py-2 text-xs font-semibold border transition-all duration-150"
                  style={{
                    fontFamily: "'Montserrat', system-ui, sans-serif",
                    borderRadius: '2px',
                    background: isSelected ? '#b8953a' : 'transparent',
                    color: isSelected ? '#fdf8f6' : isPast ? '#c5a98a' : '#2c1f14',
                    borderColor: isSelected ? '#b8953a' : isPast ? 'rgba(197,169,138,0.4)' : 'rgba(184,149,58,0.35)',
                    opacity: isPast ? 0.5 : 1,
                    cursor: isPast ? 'not-allowed' : 'pointer',
                  }}
                >
                  {t}
                </button>
              )
            })}
          </div>
        </div>
      )}

      <button
        disabled={!canProceed}
        onClick={onNext}
        className="w-full py-4 text-xs font-bold uppercase tracking-[0.2em] transition-all duration-200"
        style={{
          background: canProceed ? '#b8953a' : '#e4bfb0',
          color: canProceed ? '#fdf8f6' : '#a08060',
          fontFamily: "'Montserrat', system-ui, sans-serif",
          borderRadius: '2px',
          cursor: canProceed ? 'pointer' : 'not-allowed',
        }}
      >
        Continue to Confirmation →
      </button>
    </div>
  )
}

// ─── Step 2: Confirm & Policies ───────────────────────────────────────────────

const POLICIES = [
  { title: '50% Deposit Required', body: 'After finding your preferred slot, please pay your 50% deposit to secure your booking. This deposit is non-refundable unless you choose to reschedule in time.' },
  { title: 'Wig Preparation', body: 'Please make sure your wig is fully customized (bleached knots and plucked) before install. If not, we do offer the service. You are then also required to drop off the hair three days before your slot.' },
  { title: 'Wig Lace Condition', body: 'Wig lace must be clean and have NO GLUE before install. If not, we do offer the service — therefore you\'d have to drop the hair 2 days before.' },
  { title: 'Lateness Fee', body: 'A R50 fee applies for lateness beyond 15 minutes.' },
  { title: 'Early Booking Fee', body: 'Bookings before 7am are offered at an extra cost of R150.' },
  { title: 'Free Install Duration', body: 'Free installs last 2 months; beyond that the free install is no longer active.' },
  { title: 'House Calls', body: 'House calls are available, given the client provides transport and pays a fee (fee depends on distance).' },
]

function StepTwo({ selectedService, selectedDate, selectedTime, agreedPolicies, setAgreedPolicies, policiesOpen, setPoliciesOpen, onBack, onNext }) {
  return (
    <div
      className="rounded-sm p-8"
      style={{ background: '#fdf8f6', border: '1px solid rgba(228,191,176,0.5)', boxShadow: '0 4px 24px rgba(44,31,20,0.07)' }}
    >
      <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", color: '#2c1f14', fontSize: '1.4rem', fontWeight: 700, marginBottom: '1.5rem' }}>
        Booking Summary
      </h3>

      {/* Summary box */}
      <div className="rounded-sm p-5 mb-6" style={{ background: '#f8ede8', border: '1px solid rgba(184,149,58,0.25)' }}>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: '#8a6245', fontFamily: "'Montserrat', system-ui, sans-serif" }}>Service</p>
            <p style={{ fontFamily: "'Playfair Display', Georgia, serif", color: '#2c1f14', fontWeight: 600 }}>{selectedService?.name}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: '#8a6245', fontFamily: "'Montserrat', system-ui, sans-serif" }}>Price</p>
            <p style={{ fontFamily: "'Playfair Display', Georgia, serif", color: '#b8953a', fontWeight: 700, fontSize: '1.1rem' }}>{selectedService?.price}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: '#8a6245', fontFamily: "'Montserrat', system-ui, sans-serif" }}>Date</p>
            <p className="text-sm font-medium" style={{ color: '#2c1f14', fontFamily: "'Montserrat', system-ui, sans-serif" }}>
              {selectedDate?.toLocaleDateString('en-ZA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: '#8a6245', fontFamily: "'Montserrat', system-ui, sans-serif" }}>Time</p>
            <p className="text-sm font-medium" style={{ color: '#2c1f14', fontFamily: "'Montserrat', system-ui, sans-serif" }}>{selectedTime}</p>
          </div>
        </div>
      </div>

      {/* Key policy highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
        {[
          { icon: '⚠️', label: 'Lateness Fee', value: 'R50 after 15 min' },
          { icon: '🌙', label: 'Early Booking', value: '+R150 before 7am' },
          { icon: '📅', label: 'Drop-off Hair', value: '3 days before' },
        ].map((h) => (
          <div key={h.label} className="p-3 rounded-sm text-center" style={{ background: '#fff8f2', border: '1px solid rgba(184,149,58,0.2)' }}>
            <div className="text-lg mb-1">{h.icon}</div>
            <p className="text-xs font-semibold mb-0.5" style={{ color: '#2c1f14', fontFamily: "'Montserrat', system-ui, sans-serif" }}>{h.label}</p>
            <p className="text-xs" style={{ color: '#8a6245', fontFamily: "'Montserrat', system-ui, sans-serif" }}>{h.value}</p>
          </div>
        ))}
      </div>

      {/* Policies accordion */}
      <div className="mb-6 border rounded-sm overflow-hidden" style={{ borderColor: 'rgba(184,149,58,0.3)' }}>
        <button
          onClick={() => setPoliciesOpen(!policiesOpen)}
          className="w-full flex items-center justify-between px-5 py-4 text-left transition-colors"
          style={{ background: policiesOpen ? '#f8ede8' : '#fdf8f6', fontFamily: "'Montserrat', system-ui, sans-serif" }}
        >
          <span className="text-xs font-bold uppercase tracking-[0.15em]" style={{ color: '#2c1f14' }}>
            Booking Guidelines &amp; Policies
          </span>
          <svg
            width="16" height="16" viewBox="0 0 16 16" fill="none"
            style={{ transform: policiesOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.3s' }}
          >
            <path d="M4 6l4 4 4-4" stroke="#b8953a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        {policiesOpen && (
          <div className="px-5 pb-5 pt-4" style={{ background: '#fdf8f6', borderTop: '1px solid rgba(184,149,58,0.2)' }}>
            {POLICIES.map((p) => (
              <div key={p.title} className="mb-4 last:mb-0">
                <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: '#b8953a', fontFamily: "'Montserrat', system-ui, sans-serif" }}>
                  {p.title}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: '#3d2e22', fontFamily: "'Montserrat', system-ui, sans-serif" }}>
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Agreement checkbox */}
      <label className="flex items-start gap-3 cursor-pointer mb-8">
        <input
          type="checkbox"
          checked={agreedPolicies}
          onChange={(e) => setAgreedPolicies(e.target.checked)}
          className="mt-0.5 accent-yellow-700 w-4 h-4"
          style={{ accentColor: '#b8953a', flexShrink: 0 }}
        />
        <span className="text-sm leading-relaxed" style={{ color: '#3d2e22', fontFamily: "'Montserrat', system-ui, sans-serif" }}>
          I have read and agree to the booking guidelines and policies above, including the deposit requirement, wig preparation instructions, lateness fee, and all other terms.
        </span>
      </label>

      <div className="flex gap-4">
        <button
          onClick={onBack}
          className="flex-1 py-4 text-xs font-bold uppercase tracking-[0.18em] border transition-all duration-200"
          style={{ borderColor: '#b8953a', color: '#b8953a', fontFamily: "'Montserrat', system-ui, sans-serif", borderRadius: '2px' }}
        >
          ← Back
        </button>
        <button
          disabled={!agreedPolicies}
          onClick={onNext}
          className="flex-1 py-4 text-xs font-bold uppercase tracking-[0.18em] transition-all duration-200"
          style={{
            background: agreedPolicies ? '#b8953a' : '#e4bfb0',
            color: agreedPolicies ? '#fdf8f6' : '#a08060',
            fontFamily: "'Montserrat', system-ui, sans-serif",
            borderRadius: '2px',
            cursor: agreedPolicies ? 'pointer' : 'not-allowed',
          }}
        >
          Proceed to Payment →
        </button>
      </div>
    </div>
  )
}

// ─── Step 3: Client Details & Payment ────────────────────────────────────────

function StepThree({ selectedService, selectedDate, selectedTime, deposit, priceNum, form, setForm, onBack, onSubmit }) {
  const handleChange = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const canSubmit = form.name && form.email && form.phone

  return (
    <div
      className="rounded-sm p-8"
      style={{ background: '#fdf8f6', border: '1px solid rgba(228,191,176,0.5)', boxShadow: '0 4px 24px rgba(44,31,20,0.07)' }}
    >
      <h3 style={{ fontFamily: "'Playfair Display', Georgia, serif", color: '#2c1f14', fontSize: '1.4rem', fontWeight: 700, marginBottom: '1.5rem' }}>
        Your Details
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {[
          { label: 'Full Name *', field: 'name', type: 'text', placeholder: 'Lerato Dlamini' },
          { label: 'Email Address *', field: 'email', type: 'email', placeholder: 'lerato@email.com' },
          { label: 'Phone Number *', field: 'phone', type: 'tel', placeholder: '084 735 0534' },
          { label: 'Instagram Handle (optional)', field: 'instagram', type: 'text', placeholder: '@calidium_client' },
        ].map((f) => (
          <div key={f.field}>
            <label className="block text-xs font-semibold uppercase tracking-[0.12em] mb-2" style={{ color: '#2c1f14', fontFamily: "'Montserrat', system-ui, sans-serif" }}>
              {f.label}
            </label>
            <input
              type={f.type}
              value={form[f.field]}
              onChange={handleChange(f.field)}
              placeholder={f.placeholder}
              className="w-full px-4 py-3 text-sm border outline-none transition-all duration-200 focus:ring-1"
              style={{
                fontFamily: "'Montserrat', system-ui, sans-serif",
                color: '#2c1f14',
                background: '#fdf8f6',
                borderColor: 'rgba(184,149,58,0.4)',
                borderRadius: '2px',
              }}
            />
          </div>
        ))}
      </div>

      {/* Payment summary */}
      <div className="rounded-sm p-5 mb-8" style={{ background: '#f8ede8', border: '1.5px solid rgba(184,149,58,0.35)' }}>
        <h4 className="text-xs font-bold uppercase tracking-[0.18em] mb-4" style={{ color: '#2c1f14', fontFamily: "'Montserrat', system-ui, sans-serif" }}>
          Payment Summary
        </h4>
        <div className="space-y-2 mb-4">
          {[
            { label: selectedService?.name, value: selectedService?.price },
            { label: `${selectedDate?.toLocaleDateString('en-ZA', { day: 'numeric', month: 'short' })} at ${selectedTime}`, value: '' },
          ].map((row, i) => (
            <div key={i} className="flex justify-between items-center text-sm">
              <span style={{ color: '#6b4f3a', fontFamily: "'Montserrat', system-ui, sans-serif" }}>{row.label}</span>
              {row.value && <span style={{ fontFamily: "'Playfair Display', Georgia, serif", color: '#2c1f14', fontWeight: 600 }}>{row.value}</span>}
            </div>
          ))}
        </div>
        <div className="border-t pt-4 flex justify-between items-end" style={{ borderColor: 'rgba(184,149,58,0.3)' }}>
          <div>
            <p className="text-xs uppercase tracking-wider font-semibold mb-0.5" style={{ color: '#8a6245', fontFamily: "'Montserrat', system-ui, sans-serif" }}>Deposit Due Now (50%)</p>
            <p className="text-xs" style={{ color: '#8a6245', fontFamily: "'Montserrat', system-ui, sans-serif" }}>Remaining R{priceNum > 0 ? priceNum - deposit : '—'} paid on the day</p>
          </div>
          <p style={{ fontFamily: "'Playfair Display', Georgia, serif", color: '#b8953a', fontSize: '1.8rem', fontWeight: 700 }}>
            {priceNum > 0 ? `R${deposit}` : 'POA'}
          </p>
        </div>
      </div>

      {/* Payment placeholder */}
      <div className="rounded-sm p-5 mb-8 flex items-center gap-4" style={{ background: '#fff8f2', border: '1.5px dashed rgba(184,149,58,0.4)' }}>
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><rect x="2" y="6" width="28" height="20" rx="3" stroke="#b8953a" strokeWidth="1.5"/><path d="M2 12h28" stroke="#b8953a" strokeWidth="1.5"/><rect x="6" y="16" width="6" height="4" rx="1" fill="#b8953a"/></svg>
        <div>
          <p className="text-xs font-bold uppercase tracking-wider mb-0.5" style={{ color: '#2c1f14', fontFamily: "'Montserrat', system-ui, sans-serif" }}>Secure Payment</p>
          <p className="text-xs" style={{ color: '#8a6245', fontFamily: "'Montserrat', system-ui, sans-serif" }}>EFT / Instant payment gateway integration placeholder. Bank details will be sent via WhatsApp to 084-735-0534 on confirmation.</p>
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={onBack}
          className="flex-1 py-4 text-xs font-bold uppercase tracking-[0.18em] border transition-all duration-200"
          style={{ borderColor: '#b8953a', color: '#b8953a', fontFamily: "'Montserrat', system-ui, sans-serif", borderRadius: '2px' }}
        >
          ← Back
        </button>
        <button
          disabled={!canSubmit}
          onClick={onSubmit}
          className="flex-1 py-4 text-xs font-bold uppercase tracking-[0.18em] transition-all duration-200"
          style={{
            background: canSubmit ? '#b8953a' : '#e4bfb0',
            color: canSubmit ? '#fdf8f6' : '#a08060',
            fontFamily: "'Montserrat', system-ui, sans-serif",
            borderRadius: '2px',
            cursor: canSubmit ? 'pointer' : 'not-allowed',
          }}
        >
          Confirm Booking
        </button>
      </div>
    </div>
  )
}