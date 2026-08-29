import { ChevronLeft, ChevronRight, History, Phone, User, type LucideIcon } from 'lucide-react'
import MobileLayout from '../components/MobileLayout'

interface SettingsPageProps {
  onBack: () => void
  onSelectItem: (itemId: string) => void
}

interface SettingsMenuItem {
  id: string
  icon: LucideIcon
  title: string
  subtitle: string
}

const MENU_ITEMS: SettingsMenuItem[] = [
  {
    id: 'personal-information',
    icon: User,
    title: 'Personal Information',
    subtitle: 'Name, phone number, home address, safety preferences',
  },
  {
    id: 'emergency-contacts',
    icon: Phone,
    title: 'Emergency Contacts',
    subtitle: 'Manage trusted contacts for alerts',
  },
  {
    id: 'trip-history',
    icon: History,
    title: 'Trip History',
    subtitle: 'View past trips',
  },
]

export default function SettingsPage({ onBack, onSelectItem }: SettingsPageProps) {
  return (
    <MobileLayout className="bg-gray-50">
      <header className="flex items-center justify-between px-4 pb-4">
        <button
          type="button"
          aria-label="Back"
          onClick={onBack}
          className="cursor-pointer text-teal-primary"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="font-inter text-16 font-semibold text-text-primary">Settings</h1>
        <span className="w-6" aria-hidden />
      </header>

      <nav className="mt-2 px-6">
        <ul className="divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white px-4">
          {MENU_ITEMS.map(({ id, icon: Icon, title, subtitle }) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => onSelectItem(id)}
                className="flex w-full cursor-pointer items-center gap-4 py-4 text-left"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-teal-light">
                  <Icon size={20} className="text-teal-primary" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="font-inter text-14 block font-semibold text-text-primary">
                    {title}
                  </span>
                  <span className="font-inter text-12 mt-0.5 block leading-relaxed text-gray-400">
                    {subtitle}
                  </span>
                </span>
                <ChevronRight size={20} className="shrink-0 text-gray-300" />
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </MobileLayout>
  )
}
