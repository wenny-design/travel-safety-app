import { Settings } from 'lucide-react'
import DesignIcon from './icons/DesignIcon'

interface HeaderProps {
  onSettingsClick: () => void
}

export default function Header({ onSettingsClick }: HeaderProps) {
  return (
    <header className="flex flex-col pb-4">
      <div className="flex items-center justify-end px-4">
        <button
          type="button"
          aria-label="Settings"
          onClick={onSettingsClick}
          className="cursor-pointer text-teal-primary"
        >
          <Settings size={22} />
        </button>
      </div>

      <div className="flex flex-col items-center px-6 text-center">
        <div className="rounded-full bg-gradient-to-tr from-orange-accent via-teal-primary to-aqua-accent p-[3px]">
          <div className="flex items-center justify-center rounded-full bg-white p-3">
            <DesignIcon name="logo" size={44} className="text-teal-primary" />
          </div>
        </div>
        <p className="font-inter text-14 mt-4 max-w-[280px] font-medium text-navy-text">
          Explore the world. We&apos;ll make sure someone knows you&apos;re okay.
        </p>
      </div>
    </header>
  )
}
