import Header from '../components/Header'
import MobileLayout from '../components/MobileLayout'
import TripCarousel from '../components/TripCarousel'
import DesignIcon from '../components/icons/DesignIcon'

interface HomePageProps {
  onOpenSettings: () => void
  onStartCreateTrip: () => void
}

export default function HomePage({ onOpenSettings, onStartCreateTrip }: HomePageProps) {
  return (
    <MobileLayout className="bg-gradient-to-b from-[#F0FDFA] to-[#E6F4F1]">
      <Header onSettingsClick={onOpenSettings} />
      <TripCarousel />

      <div className="mt-6 flex flex-col gap-6">
        <p
          className="font-inter text-10 flex items-center justify-center gap-1 text-center leading-relaxed text-text-primary"
          style={{ paddingInline: 'var(--carousel-inset)' }}
        >
          <DesignIcon name="help" size={16} className="shrink-0 text-teal-primary" />
          <span>
            How will the safety plan work?{' '}
            <button
              type="button"
              className="cursor-pointer font-semibold text-orange-accent underline underline-offset-2"
            >
              Click
            </button>{' '}
            for a preview
          </span>
        </p>

        <div className="px-6">
          <button
            type="button"
            onClick={onStartCreateTrip}
            className="font-inter text-16 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-teal-600 px-6 py-3.5 font-semibold text-white shadow-md transition-colors hover:bg-teal-700"
          >
            <DesignIcon name="plus" size={18} className="text-white" />
            Add New Trip
          </button>
        </div>
      </div>
    </MobileLayout>
  )
}
