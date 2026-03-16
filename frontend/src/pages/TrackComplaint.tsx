import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ShieldCheck, Check } from 'lucide-react'
import Navbar from '../components/Navbar'
import Button from '../components/Button'
import StatusBadge from '../components/StatusBadge'

const TIMELINE_STEPS = ['Submitted', 'Under Review', 'Assigned', 'Resolve'] as const

const mockUpdates = [
  { date: 'Feb 18, 2026', message: 'Assigned to Technician.' },
  { date: 'Feb 19, 2026', message: 'Investigation in progress.' },
]

export default function TrackComplaint() {
  const { trackingId } = useParams<{ trackingId: string }>()
  const navigate = useNavigate()
  const [searchId, setSearchId] = useState(trackingId ? decodeURIComponent(trackingId) : '')
  const [searchedId, setSearchedId] = useState(trackingId ? decodeURIComponent(trackingId) : '')
  const [activeStepIndex] = useState(2) // 0-based: Assigned = index 2

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setSearchedId(searchId.trim())
  }

  const displayId = searchedId || 'CMP - 2026 - 00010'
  const subject = 'Noise Issue'
  const status = 'In Review'

  return (
    <div className="min-h-screen bg-light-beige">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
        <h1 className="mb-6 text-xl font-semibold text-gray-600">Track Complaint</h1>

        <form onSubmit={handleSearch} className="mb-6 flex flex-col gap-3 sm:flex-row sm:gap-2">
          <input
            type="text"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            placeholder="Enter Tracking ID"
            className="flex-1 rounded-lg bg-primary-dark px-4 py-3 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-accent-brown"
          />
          <Button type="submit" variant="primary">
            Search
          </Button>
        </form>

        <div className="overflow-hidden rounded-2xl shadow-card">
          {/* Header */}
          <div className="bg-primary-dark px-6 py-5">
            <div className="flex flex-wrap items-center gap-2">
              <ShieldCheck className="h-6 w-6 text-white" />
              <span className="text-lg font-bold text-white">{displayId}</span>
            </div>
            <p className="mt-2 text-white">{subject}</p>
            <p className="mt-1 text-sm text-white/90">
              Status: <StatusBadge status={status} className="ml-1" />
            </p>
          </div>

          {/* Timeline */}
          <div className="border-b border-gray-200 bg-light-beige px-6 py-8">
            <div className="flex items-center justify-between">
              {TIMELINE_STEPS.map((step, i) => {
                const isCompleted = i < activeStepIndex
                const isActive = i === activeStepIndex
                const isPending = i > activeStepIndex
                const isLast = i === TIMELINE_STEPS.length - 1
                return (
                  <div key={step} className="flex flex-1 items-center">
                    <div className="flex flex-col items-center">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 ${
                          isActive
                            ? 'border-primary-dark bg-primary-dark text-white'
                            : isCompleted
                              ? 'border-primary-dark bg-primary-dark text-white'
                              : isPending
                                ? 'border-primary-dark bg-white text-primary-dark'
                                : 'bg-light-beige border-accent-brown text-accent-brown-form'
                        }`}
                      >
                        {isCompleted || isActive ? (
                          <Check className="h-5 w-5" />
                        ) : (
                          <span className="text-xs font-medium">{i + 1}</span>
                        )}
                      </div>
                      <span className="mt-2 text-center text-sm font-medium text-gray-900">
                        {step}
                      </span>
                    </div>
                    {!isLast && (
                      <div
                        className={`mx-1 flex-1 border-t-2 sm:mx-2 ${
                          i < activeStepIndex ? 'border-primary-dark' : 'border-accent-brown/50'
                        }`}
                      />
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Updates */}
          <div className="bg-light-beige px-6 py-6">
            <h3 className="mb-4 font-bold text-gray-900">Updates</h3>
            <ul className="space-y-3">
              {mockUpdates.map((update, i) => (
                <li
                  key={i}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-accent-brown-form px-4 py-3 text-white"
                >
                  <span className="text-sm font-medium">{update.date}</span>
                  <span className="text-sm">{update.message}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6">
          <Button variant="secondary" onClick={() => navigate('/dashboard')}>
            Back to Dashboard
          </Button>
        </div>
      </main>
    </div>
  )
}
