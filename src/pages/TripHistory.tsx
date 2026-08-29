import { useState } from 'react'
import { Check, ChevronLeft, HelpCircle } from 'lucide-react'
import MobileLayout from '../components/MobileLayout'

interface TripHistoryPageProps {
  onBack: () => void
}

type TripStatus = 'completed' | 'canceled' | 'alarm-sent'

interface PastTrip {
  id: string
  date: string
  tripName: string
  status: TripStatus
  etaAtHome: string
  actualArrivalAt: string
  emergencyContact: string
}

const PAST_TRIPS: PastTrip[] = [
  {
    id: 'trip-miami',
    date: 'Aug 7, 2026',
    tripName: 'Miami 3 Days, Weekend Party',
    status: 'completed',
    etaAtHome: '9:00 p.m., 7th Aug, 2026',
    actualArrivalAt: '8:40 p.m., 7th Aug, 2026',
    emergencyContact: 'Victoria',
  },
  {
    id: 'trip-napa',
    date: 'Aug 3, 2026',
    tripName: 'Napa Valley Wine Tasting',
    status: 'alarm-sent',
    etaAtHome: '6:00 p.m., 3rd Aug, 2026',
    actualArrivalAt: '11:45 p.m., 3rd Aug, 2026',
    emergencyContact: 'Daniel',
  },
  {
    id: 'trip-downtown',
    date: 'Aug 3, 2026',
    tripName: 'Downtown Business Trip',
    status: 'canceled',
    etaAtHome: '5:00 p.m., 3rd Aug, 2026',
    actualArrivalAt: '—',
    emergencyContact: 'Victoria',
  },
  {
    id: 'trip-yellowstone',
    date: 'Jul 30, 2026',
    tripName: 'Yellowstone 7-day Self-drive',
    status: 'completed',
    etaAtHome: '9:00 p.m., 30th Jul, 2026',
    actualArrivalAt: '9:05 p.m., 30th Jul, 2026',
    emergencyContact: 'Victoria',
  },
  {
    id: 'trip-tahoe',
    date: 'Jul 20, 2026',
    tripName: 'Lake Tahoe Ski Weekend',
    status: 'completed',
    etaAtHome: '8:00 p.m., 20th Jul, 2026',
    actualArrivalAt: '7:50 p.m., 20th Jul, 2026',
    emergencyContact: 'Daniel',
  },
  {
    id: 'trip-yosemite',
    date: 'Jul 7, 2026',
    tripName: 'Yosemite Backpacking',
    status: 'alarm-sent',
    etaAtHome: '10:00 p.m., 6th Jul, 2026',
    actualArrivalAt: '1:30 a.m., 7th Jul, 2026',
    emergencyContact: 'Victoria',
  },
]

const STATUS_CONFIG: Record<TripStatus, { label: string; textClassName: string }> = {
  completed: { label: 'Completed', textClassName: 'text-green-600' },
  canceled: { label: 'Canceled', textClassName: 'text-gray-500' },
  'alarm-sent': { label: 'Alarm Sent', textClassName: 'text-red-600' },
}

type ListEntry = { kind: 'date'; key: string; date: string } | { kind: 'trip'; key: string; trip: PastTrip }

function buildListEntries(trips: PastTrip[]): ListEntry[] {
  const entries: ListEntry[] = []
  let lastDate: string | null = null

  for (const trip of trips) {
    if (trip.date !== lastDate) {
      entries.push({ kind: 'date', key: `date-${trip.date}`, date: trip.date })
      lastDate = trip.date
    }
    entries.push({ kind: 'trip', key: trip.id, trip })
  }

  return entries
}

function StatusIndicator({ status }: { status: TripStatus }) {
  const config = STATUS_CONFIG[status]
  return (
    <span className={`font-inter text-12 flex items-center gap-1 font-medium ${config.textClassName}`}>
      {status === 'completed' && <Check size={14} />}
      {config.label}
    </span>
  )
}

function TripHistoryCard({
  trip,
  isExpanded,
  onToggle,
}: {
  trip: PastTrip
  isExpanded: boolean
  onToggle: () => void
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white">
      <div className="px-4 pt-3.5 pb-3">
        <p className="font-inter text-14 font-semibold text-text-primary">{trip.tripName}</p>
        <div className="mt-1.5 flex items-center justify-between gap-2">
          <StatusIndicator status={trip.status} />
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isExpanded}
            className="font-inter text-12 flex cursor-pointer items-center gap-1 font-medium text-teal-primary"
          >
            {isExpanded ? 'Show less' : 'Show more'}
            <ChevronLeft
              size={14}
              className={`transition-transform ${isExpanded ? 'rotate-90' : '-rotate-90'}`}
            />
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="flex flex-col gap-2 border-t border-gray-200 px-4 py-3">
          <div className="flex items-center justify-between gap-3">
            <dt className="font-inter text-12 font-semibold text-text-primary">ETA at Home</dt>
            <dd className="font-inter text-12 text-right text-text-primary">{trip.etaAtHome}</dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="font-inter text-12 font-semibold text-text-primary">
              Actual arrival at
            </dt>
            <dd className="font-inter text-12 text-right text-text-primary">
              {trip.actualArrivalAt}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="font-inter text-12 font-semibold text-text-primary">
              Emergency Contact
            </dt>
            <dd className="font-inter text-12 text-right text-text-primary">
              {trip.emergencyContact}
            </dd>
          </div>
        </div>
      )}
    </div>
  )
}

export default function TripHistoryPage({ onBack }: TripHistoryPageProps) {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set())
  const [isInfoOpen, setIsInfoOpen] = useState(false)

  function toggleExpanded(id: string) {
    setExpandedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const entries = buildListEntries(PAST_TRIPS)

  return (
    <MobileLayout className="bg-gray-50">
      <header className="flex items-center justify-between px-4 pb-4">
        <button
          type="button"
          aria-label="Back to Settings"
          onClick={onBack}
          className="cursor-pointer text-teal-primary"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="font-inter text-16 font-semibold text-text-primary">Trip History</h1>
        <span className="w-6" aria-hidden />
      </header>

      <div className="mt-1 flex items-center justify-center gap-1.5 px-6">
        <p className="font-inter text-12 text-gray-400">What do these statuses mean?</p>
        <button
          type="button"
          aria-label="What do these statuses mean?"
          onClick={() => setIsInfoOpen(true)}
          className="cursor-pointer text-teal-primary"
        >
          <HelpCircle size={14} />
        </button>
      </div>

      <div className="mt-3 flex flex-col gap-3 px-6">
        {PAST_TRIPS.length === 0 && (
          <p className="font-inter text-12 mt-4 text-center text-gray-400">
            No past trips yet. Completed trips will show up here.
          </p>
        )}

        {entries.map((entry) =>
          entry.kind === 'date' ? (
            <p
              key={entry.key}
              className="font-inter text-12 mt-2 text-center font-medium text-gray-400"
            >
              {entry.date}
            </p>
          ) : (
            <TripHistoryCard
              key={entry.key}
              trip={entry.trip}
              isExpanded={expandedIds.has(entry.trip.id)}
              onToggle={() => toggleExpanded(entry.trip.id)}
            />
          ),
        )}
      </div>

      {isInfoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Trip status information"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-6"
          onClick={() => setIsInfoOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-3xl bg-white p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-teal-light">
                <HelpCircle size={18} className="text-teal-primary" />
              </span>
              <div className="font-inter text-14 pt-1.5 leading-relaxed text-text-primary">
                <p>
                  <span className="font-semibold text-green-600">Completed</span> — every
                  scheduled check-in was made and you arrived home safely.
                </p>
                <p className="mt-2">
                  <span className="font-semibold text-red-600">Alarm Sent</span> — a check-in
                  was missed, so your emergency contact was notified.
                </p>
                <p className="mt-2">
                  <span className="font-semibold text-gray-500">Canceled</span> — the trip was
                  removed before it started.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsInfoOpen(false)}
              className="font-inter text-14 mt-5 flex w-full cursor-pointer items-center justify-center rounded-full bg-teal-primary px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </MobileLayout>
  )
}
