import { useState } from 'react'
import { Check, ChevronLeft, HelpCircle } from 'lucide-react'
import MobileLayout from '../components/MobileLayout'

interface PersonalInformationPageProps {
  onBack: () => void
}

type SafetyPreference = 'standard' | 'strict'

interface SafetyPreferenceOption {
  id: SafetyPreference
  title: string
  subtitle: string
}

const SAFETY_PREFERENCE_OPTIONS: SafetyPreferenceOption[] = [
  {
    id: 'standard',
    title: 'Standard (Recommended)',
    subtitle:
      'Auto check-in when you arrive in your home safe zone. Daily manual check-in required elsewhere.',
  },
  {
    id: 'strict',
    title: 'Strict',
    subtitle: 'Manual check-in required every 6 hours, even inside your home safe zone.',
  },
]

const US_STATES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'DC', 'FL', 'GA', 'HI', 'ID', 'IL', 'IN',
  'IA', 'KS', 'KY', 'LA', 'ME', 'MD', 'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH',
  'NJ', 'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC', 'SD', 'TN', 'TX', 'UT',
  'VT', 'VA', 'WA', 'WV', 'WI', 'WY',
]

const inputClassName =
  'font-inter text-14 w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-text-primary placeholder:text-gray-400 focus:border-teal-primary focus:outline-none focus:ring-1 focus:ring-teal-primary'

function FieldLabel({ children }: { children: string }) {
  return (
    <label className="font-inter text-12 mb-1.5 block font-medium text-text-primary">
      {children}
    </label>
  )
}

function SectionHeading({ children }: { children: string }) {
  return <h2 className="font-inter text-16 font-semibold text-text-primary">{children}</h2>
}

export default function PersonalInformationPage({ onBack }: PersonalInformationPageProps) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [addressLine1, setAddressLine1] = useState('')
  const [addressLine2, setAddressLine2] = useState('')
  const [city, setCity] = useState('')
  const [state, setState] = useState('')
  const [zipCode, setZipCode] = useState('')
  const [safetyPreference, setSafetyPreference] = useState<SafetyPreference>('standard')
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false)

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
        <h1 className="font-inter text-16 font-semibold text-text-primary">
          Personal Information
        </h1>
        <span className="w-6" aria-hidden />
      </header>

      <form className="mt-2 flex flex-col gap-6 px-6" onSubmit={(event) => event.preventDefault()}>
        <section className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-4">
          <div>
            <FieldLabel>Name</FieldLabel>
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Jane Doe"
              className={inputClassName}
            />
          </div>
          <div>
            <FieldLabel>Phone Number</FieldLabel>
            <input
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="e.g. (555) 123-4567"
              className={inputClassName}
            />
          </div>
        </section>

        <section className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-4">
          <div>
            <div className="flex items-center gap-1.5">
              <SectionHeading>Home Address</SectionHeading>
              <button
                type="button"
                aria-label="Learn how your home safe zone works"
                onClick={() => setIsInfoModalOpen(true)}
                className="cursor-pointer text-teal-primary"
              >
                <HelpCircle size={16} />
              </button>
            </div>
            <p className="font-inter text-12 mt-1.5 leading-relaxed text-gray-500">
              Your address is encrypted and never shared with emergency contacts. It&rsquo;s
              solely used to define your safe zone.
            </p>
          </div>

          <input
            type="text"
            value={addressLine1}
            onChange={(event) => setAddressLine1(event.target.value)}
            placeholder="Address Line 1"
            className={inputClassName}
          />
          <input
            type="text"
            value={addressLine2}
            onChange={(event) => setAddressLine2(event.target.value)}
            placeholder="Address Line 2"
            className={inputClassName}
          />
          <input
            type="text"
            value={city}
            onChange={(event) => setCity(event.target.value)}
            placeholder="City"
            className={inputClassName}
          />

          <div className="flex gap-3">
            <select
              value={state}
              onChange={(event) => setState(event.target.value)}
              aria-label="State"
              className={`${inputClassName} appearance-none`}
            >
              <option value="" disabled>
                State
              </option>
              {US_STATES.map((code) => (
                <option key={code} value={code}>
                  {code}
                </option>
              ))}
            </select>
            <input
              type="text"
              inputMode="numeric"
              value={zipCode}
              onChange={(event) => setZipCode(event.target.value)}
              placeholder="Zip code"
              className={inputClassName}
            />
          </div>
        </section>

        <section className="flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-4">
          <SectionHeading>Safety Preference</SectionHeading>

          <div className="flex flex-col gap-3">
            {SAFETY_PREFERENCE_OPTIONS.map((option) => {
              const isSelected = safetyPreference === option.id
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSafetyPreference(option.id)}
                  aria-pressed={isSelected}
                  className={`relative flex w-full cursor-pointer flex-col gap-1 rounded-2xl border px-4 py-3 text-left transition-colors ${
                    isSelected
                      ? 'border-teal-primary bg-teal-light'
                      : 'border-gray-200 bg-white hover:border-teal-primary'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-inter text-14 font-semibold text-text-primary">
                      {option.title}
                    </span>
                    <span
                      className={`flex size-5 shrink-0 items-center justify-center rounded-full border ${
                        isSelected
                          ? 'border-teal-primary bg-teal-primary'
                          : 'border-gray-300 bg-white'
                      }`}
                    >
                      {isSelected && <Check size={12} className="text-white" />}
                    </span>
                  </div>
                  <p className="font-inter text-12 leading-relaxed text-gray-500">
                    {option.subtitle}
                  </p>
                </button>
              )
            })}
          </div>
        </section>

        <button
          type="button"
          onClick={onBack}
          className="font-inter text-16 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-teal-primary px-6 py-3.5 font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
        >
          Save Changes
        </button>
      </form>

      {isInfoModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Home safe zone information"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-6"
          onClick={() => setIsInfoModalOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-3xl bg-white p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-teal-light">
                <HelpCircle size={18} className="text-teal-primary" />
              </span>
              <p className="font-inter text-14 pt-1.5 leading-relaxed text-text-primary">
                When you enter your home safe zone, the app automatically completes your
                scheduled check-in under Standard mode.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsInfoModalOpen(false)}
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
