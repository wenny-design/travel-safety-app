import { trips } from '../mocks/tripData'
import { useDragScroll } from '../hooks/useDragScroll'
import TripCard from './TripCard'

export default function TripCarousel() {
  const scrollRef = useDragScroll<HTMLDivElement>()

  return (
    <section className="mt-2 min-w-0 w-full overflow-hidden">
      <div
        ref={scrollRef}
        className="trip-carousel-track scrollbar-hide flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-2 touch-pan-x select-none"
      >
        {trips.map((trip) => (
          <TripCard key={trip.id} trip={trip} />
        ))}
      </div>
    </section>
  )
}
