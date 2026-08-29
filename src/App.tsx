import { useState } from 'react'
import HomePage from './pages/Home'
import CreateTripPage from './pages/CreateTripPage'
import SettingsPage from './pages/Settings'
import PersonalInformationPage from './pages/PersonalInformation'
import EmergencyContactsPage from './pages/EmergencyContacts'
import TripHistoryPage from './pages/TripHistory'

type View =
  | 'home'
  | 'create-trip'
  | 'settings'
  | 'personal-information'
  | 'emergency-contacts'
  | 'trip-history'

export default function App() {
  const [view, setView] = useState<View>('home')
  const [settingsReturnView, setSettingsReturnView] = useState<View>('home')

  function openSettings() {
    setSettingsReturnView(view)
    setView('settings')
  }

  if (view === 'personal-information') {
    return <PersonalInformationPage onBack={() => setView('settings')} />
  }

  if (view === 'emergency-contacts') {
    return <EmergencyContactsPage onBack={() => setView('settings')} />
  }

  if (view === 'trip-history') {
    return <TripHistoryPage onBack={() => setView('settings')} />
  }

  if (view === 'settings') {
    return (
      <SettingsPage
        onBack={() => setView(settingsReturnView)}
        onSelectItem={(itemId) => {
          if (itemId === 'personal-information') {
            setView('personal-information')
          } else if (itemId === 'emergency-contacts') {
            setView('emergency-contacts')
          } else if (itemId === 'trip-history') {
            setView('trip-history')
          }
        }}
      />
    )
  }

  if (view === 'create-trip') {
    return <CreateTripPage onBack={() => setView('home')} onOpenSettings={openSettings} />
  }

  return <HomePage onOpenSettings={openSettings} onStartCreateTrip={() => setView('create-trip')} />
}
