import type { Trip } from '../mocks/tripData'
import DesignIcon from './icons/DesignIcon'

interface TripCardProps {
  trip: Trip
}

export default function TripCard({ trip }: TripCardProps) {
  const [hours, minutes] = trip.checkInTime.split(':')

  return (
    <article className="trip-card relative flex shrink-0 snap-center flex-col rounded-3xl border-2 border-teal-500/80 bg-white p-6 shadow-lg shadow-teal-500/10">
      <span className="font-inter text-10 absolute right-5 top-5 rounded-full bg-orange-100 px-2.5 py-1 font-bold text-orange-600">
        {trip.nextCheckIn} Check-ins
      </span>

      <p className="font-inter text-10 text-text-primary">
        Next Check-in ({trip.nextCheckIn})
      </p>

      <div className="mt-2 flex items-center justify-center">
        <span className="text-countdown font-extrabold text-orange-accent">{hours}</span>
        <span className="text-countdown mx-1 font-extrabold text-navy-text">:</span>
        <span className="text-countdown font-extrabold text-orange-accent">{minutes}</span>
      </div>

      <h2 className="font-inter text-18 mt-4 border-b border-gray-200 pb-4 text-center font-semibold text-text-primary">
        {trip.tripName}
      </h2>

      <dl className="font-inter mt-4 space-y-4 text-left">
        <div>
          <dt className="text-14 font-semibold text-text-primary">ETA at Home</dt>
          <dd className="text-12 mt-0.5 text-text-primary">{trip.etaAtHome}</dd>
        </div>

        <div>
          <dt className="text-14 font-semibold text-text-primary">
            Anticipated no-signal period
          </dt>
          <dd className="mt-2 rounded-2xl bg-teal-50/80 px-4 py-3">
            <div className="flex items-start gap-2">
              <DesignIcon
                name="info"
                size={16}
                className="mt-0.5 shrink-0 text-teal-600"
              />
              <div>
                <p className="text-12 text-teal-800">
                  {trip.noSignalPeriod.start} - {trip.noSignalPeriod.end}
                </p>
                <p className="text-10 mt-1 text-teal-600">
                  No check-in needed during this period
                </p>
              </div>
            </div>
          </dd>
        </div>

        <div>
          <dt className="text-14 font-semibold text-text-primary">
            Emergency Contact
          </dt>
          <dd className="text-12 mt-0.5 text-text-primary">
            {trip.emergencyContact}
          </dd>
        </div>
      </dl>

      <div className="mt-6 flex flex-col gap-3">
        <button
          type="button"
          className="font-inter text-12 flex cursor-pointer items-center justify-center gap-2 rounded-full border border-teal-primary px-4 py-2.5 font-medium text-teal-primary transition-colors hover:bg-teal-light"
        >
          <DesignIcon name="clock" size={16} className="text-teal-primary" />
          Delay next check-in (30 mins)
        </button>
        <button
          type="button"
          className="font-inter text-12 flex cursor-pointer items-center justify-center gap-2 rounded-full border border-teal-primary px-4 py-2.5 font-medium text-teal-primary transition-colors hover:bg-teal-light"
        >
          <DesignIcon name="edit" size={16} className="text-teal-primary" />
          Modify this trip&apos;s plan
        </button>
        <button
          type="button"
          className="font-inter text-12 flex cursor-pointer items-center justify-center gap-2 rounded-full border border-teal-primary px-4 py-2.5 font-medium text-teal-primary transition-colors hover:bg-teal-light"
        >
          <DesignIcon name="check" size={16} className="text-teal-primary" />
          Advance-complete this trip
        </button>
      </div>
    </article>
  )
}
