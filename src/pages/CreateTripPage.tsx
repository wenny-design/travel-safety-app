import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  Check,
  ChevronLeft,
  HardDrive,
  Info,
  Mic,
  Paperclip,
  Plus,
  Send,
  Settings,
} from 'lucide-react'
import MobileLayout from '../components/MobileLayout'

interface CreateTripPageProps {
  onBack: () => void
  onOpenSettings: () => void
}

type TextMessage = {
  id: string
  role: 'user' | 'ai'
  kind: 'text'
  text: string
}

type CardMessage = {
  id: string
  role: 'ai'
  kind: 'card'
}

type ChatMessage = TextMessage | CardMessage

type DemoPhase =
  | 'awaiting-itinerary'
  | 'thinking-itinerary'
  | 'awaiting-signal-window'
  | 'thinking-signal-window'
  | 'plan-ready'
  | 'awaiting-change'
  | 'thinking-change'
  | 'confirmed'

const WELCOME_TEXT =
  "Tell me about your upcoming trip, and I'll keep you connected along the way. Where are you going? When, and for how long? Feel free to share your route or plans."

const WATERMARK_TEXT =
  "e.g. I'll go to Yellowstone for a 7 days trip, start from next Wednesday. With my boyfriend. There will be a lot of hiking, and some animal watching I guess? Planned to come back home before midnight on the last day."

const FIRST_USER_MESSAGE =
  "I'll go to Yellowstone for a 7 days trip, start from next Wednesday. With my boyfriend. There will be a lot of hiking, and some animal watching I guess? Planned to come back home before midnight on the last day."

const FIRST_AI_RESPONSE =
  "Sounds like an amazing trip! Just a heads-up: large areas of Yellowstone have no cell service. Do you know roughly when you'll be out of signal? This helps me avoid sending unnecessary alerts to your emergency contacts."

const SECOND_USER_MESSAGE =
  "Well, We'll camping in the park from 27 to 29, so definitely no signal these days."

const SECOND_AI_RESPONSE =
  "Got it! I've tailored a safety plan based on your itinerary:"

const CHANGE_PROMPT_TEXT =
  "Sure! Tell me what you'd like to adjust, and I'll update the plan."

const CHANGE_ACK_TEXT = "Got it, I've updated your plan accordingly:"

const CONFIRM_TEXT =
  "Great, your safety plan is confirmed! We'll keep Victoria updated automatically, so you can just enjoy the trip."

const THINKING_DELAY_MS = 1500

function AiBubble({ children }: { children: ReactNode }) {
  return (
    <div className="flex justify-start">
      <div className="font-inter text-12 max-w-[85%] rounded-2xl rounded-tl-sm border border-gray-200 bg-white px-4 py-3 leading-relaxed text-text-primary">
        {children}
      </div>
    </div>
  )
}

function UserBubble({ children }: { children: ReactNode }) {
  return (
    <div className="flex justify-end">
      <div className="font-inter text-12 max-w-[85%] rounded-2xl rounded-tr-sm bg-teal-primary px-4 py-3 leading-relaxed text-white">
        {children}
      </div>
    </div>
  )
}

function ThinkingBubble() {
  return (
    <div className="flex justify-start">
      <div className="font-inter text-12 flex items-center gap-2 rounded-2xl rounded-tl-sm border border-gray-200 bg-white px-4 py-3 text-text-primary">
        <span>AI is analyzing itinerary</span>
        <span className="flex items-center gap-0.5">
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-teal-primary [animation-delay:-0.3s]" />
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-teal-primary [animation-delay:-0.15s]" />
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-teal-primary" />
        </span>
      </div>
    </div>
  )
}

function SafetyPlanCard() {
  return (
    <div className="flex justify-start">
      <article className="w-[90%] max-w-[320px] rounded-3xl border border-teal-primary bg-white p-5">
        <h3 className="font-inter text-14 border-b border-gray-200 pb-3 font-semibold text-text-primary">
          Yellowstone 7-day Self-drive Safety Card
        </h3>

        <dl className="font-inter mt-4 space-y-4 text-left">
          <div>
            <dt className="text-12 font-semibold text-text-primary">Check-in Time</dt>
            <dd className="text-12 mt-0.5 text-text-primary">9:00 p.m. everyday</dd>
          </div>

          <div>
            <dt className="text-12 font-semibold text-text-primary">
              Total Number of Check-ins
            </dt>
            <dd className="text-12 mt-0.5 text-text-primary">4 times</dd>
          </div>

          <div>
            <dt className="text-12 font-semibold text-text-primary">ETA at Home</dt>
            <dd className="text-12 mt-0.5 text-text-primary">9:00 p.m., 30th Jul, 2026</dd>
          </div>

          <div>
            <dt className="text-12 font-semibold text-text-primary">
              Anticipated no-signal period
            </dt>
            <dd className="mt-2 rounded-2xl bg-gray-100 px-4 py-3">
              <div className="flex items-start gap-2">
                <Info size={16} className="mt-0.5 shrink-0 text-teal-primary" />
                <div>
                  <p className="text-12 text-text-primary">
                    27th Jul, 2026 – 29th Jul, 2026
                  </p>
                  <p className="text-10 mt-1 text-teal-primary">
                    No check-in needed during this period
                  </p>
                </div>
              </div>
            </dd>
          </div>

          <div>
            <dt className="text-12 font-semibold text-text-primary">Emergency Contact</dt>
            <dd className="text-12 mt-0.5 text-text-primary">Victoria</dd>
          </div>
        </dl>
      </article>
    </div>
  )
}

export default function CreateTripPage({ onBack, onOpenSettings }: CreateTripPageProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [phase, setPhase] = useState<DemoPhase>('awaiting-itinerary')
  const [inputValue, setInputValue] = useState('')
  const [isUploadMenuOpen, setIsUploadMenuOpen] = useState(false)

  const idRef = useRef(0)
  const timeoutsRef = useRef<number[]>([])
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const isThinking =
    phase === 'thinking-itinerary' ||
    phase === 'thinking-signal-window' ||
    phase === 'thinking-change'

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, isThinking, phase])

  useEffect(() => {
    const timeouts = timeoutsRef.current
    return () => {
      timeouts.forEach((timeoutId) => window.clearTimeout(timeoutId))
    }
  }, [])

  function nextId() {
    idRef.current += 1
    return `msg-${idRef.current}`
  }

  function scheduleAfterThinking(callback: () => void) {
    const timeoutId = window.setTimeout(callback, THINKING_DELAY_MS)
    timeoutsRef.current.push(timeoutId)
  }

  function handleScriptedTrigger() {
    if (phase === 'awaiting-itinerary') {
      setMessages((prev) => [
        ...prev,
        { id: nextId(), role: 'user', kind: 'text', text: FIRST_USER_MESSAGE },
      ])
      setInputValue('')
      setPhase('thinking-itinerary')

      scheduleAfterThinking(() => {
        setMessages((prev) => [
          ...prev,
          { id: nextId(), role: 'ai', kind: 'text', text: FIRST_AI_RESPONSE },
        ])
        setPhase('awaiting-signal-window')
      })
      return
    }

    if (phase === 'awaiting-signal-window') {
      setMessages((prev) => [
        ...prev,
        { id: nextId(), role: 'user', kind: 'text', text: SECOND_USER_MESSAGE },
      ])
      setInputValue('')
      setPhase('thinking-signal-window')

      scheduleAfterThinking(() => {
        setMessages((prev) => [
          ...prev,
          { id: nextId(), role: 'ai', kind: 'text', text: SECOND_AI_RESPONSE },
          { id: nextId(), role: 'ai', kind: 'card' },
        ])
        setPhase('plan-ready')
      })
    }
  }

  function handleFreeSend() {
    const text = inputValue.trim()
    if (!text) return

    setMessages((prev) => [...prev, { id: nextId(), role: 'user', kind: 'text', text }])
    setInputValue('')
    setPhase('thinking-change')

    scheduleAfterThinking(() => {
      setMessages((prev) => [
        ...prev,
        { id: nextId(), role: 'ai', kind: 'text', text: CHANGE_ACK_TEXT },
        { id: nextId(), role: 'ai', kind: 'card' },
      ])
      setPhase('plan-ready')
    })
  }

  function handleAskToChange() {
    setMessages((prev) => [
      ...prev,
      { id: nextId(), role: 'ai', kind: 'text', text: CHANGE_PROMPT_TEXT },
    ])
    setPhase('awaiting-change')
    inputRef.current?.focus()
  }

  function handleConfirmPlan() {
    setMessages((prev) => [
      ...prev,
      { id: nextId(), role: 'ai', kind: 'text', text: CONFIRM_TEXT },
    ])
    setPhase('confirmed')
  }

  function handlePrimaryAction() {
    if (phase === 'awaiting-itinerary' || phase === 'awaiting-signal-window') {
      handleScriptedTrigger()
      return
    }
    if (phase === 'awaiting-change') {
      handleFreeSend()
    }
  }

  const isScriptedPhase = phase === 'awaiting-itinerary' || phase === 'awaiting-signal-window'
  const isInputDisabled = isThinking || phase === 'plan-ready'
  const isSendDisabled =
    isThinking || phase === 'plan-ready' || (phase === 'awaiting-change' && inputValue.trim() === '')

  return (
    <MobileLayout fullHeight safeBottom={false} className="bg-gray-50">
      <header className="flex shrink-0 items-center justify-between border-b border-gray-200 bg-gray-50 px-4 pb-4">
        <button
          type="button"
          aria-label="Back"
          onClick={onBack}
          className="cursor-pointer text-teal-primary"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="font-inter text-16 font-semibold text-text-primary">Create New Trip</h1>
        <button
          type="button"
          aria-label="Settings"
          className="cursor-pointer text-teal-primary"
          onClick={onOpenSettings}
        >
          <Settings size={22} />
        </button>
      </header>

      <div className="scrollbar-hide flex flex-1 flex-col overflow-y-auto px-4 pb-4">
        <div className="flex flex-col gap-3 pt-4">
          <AiBubble>{WELCOME_TEXT}</AiBubble>

          {messages.map((message) => {
            if (message.kind === 'card') {
              return <SafetyPlanCard key={message.id} />
            }
            return message.role === 'user' ? (
              <UserBubble key={message.id}>{message.text}</UserBubble>
            ) : (
              <AiBubble key={message.id}>{message.text}</AiBubble>
            )
          })}

          {isThinking && <ThinkingBubble />}

          {phase === 'plan-ready' && (
            <div className="flex flex-col gap-3 pl-1">
              <p className="font-inter text-12 leading-relaxed text-text-primary">
                Does everything look good? You can ask me to adjust anything, or confirm
                below.
              </p>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handleAskToChange}
                  className="font-inter text-12 flex-1 cursor-pointer rounded-full border border-teal-primary px-4 py-2.5 font-medium text-teal-primary transition-colors hover:bg-teal-light"
                >
                  Ask to Change
                </button>
                <button
                  type="button"
                  onClick={handleConfirmPlan}
                  className="font-inter text-12 flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-teal-primary px-4 py-2.5 font-medium text-white transition-opacity hover:opacity-90"
                >
                  <Check size={14} />
                  Confirm Plan
                </button>
              </div>
            </div>
          )}
        </div>

        {messages.length === 0 && !isThinking && (
          <div className="flex flex-1 items-center justify-center px-4 py-8 text-center">
            <p className="font-inter text-12 italic leading-relaxed text-gray-300">
              {WATERMARK_TEXT}
            </p>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      <div className="pb-safe shrink-0 border-t border-gray-200 bg-white px-4 py-3">
        {phase === 'confirmed' ? (
          <button
            type="button"
            onClick={onBack}
            className="font-inter text-16 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-teal-primary px-6 py-3.5 font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
          >
            Back to My Trips
          </button>
        ) : (
          <div className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2.5">
            <div className="relative flex shrink-0 items-center">
              <button
                type="button"
                aria-label="Add attachment"
                aria-expanded={isUploadMenuOpen}
                onClick={() => setIsUploadMenuOpen((prev) => !prev)}
                className="cursor-pointer text-teal-primary"
              >
                <Plus size={20} />
              </button>

              {isUploadMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setIsUploadMenuOpen(false)}
                  />
                  <div
                    role="menu"
                    className="absolute bottom-full left-0 z-50 mb-2 w-48 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg"
                  >
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => setIsUploadMenuOpen(false)}
                      className="font-inter text-12 flex w-full cursor-pointer items-center gap-2.5 px-4 py-3 text-left text-text-primary hover:bg-gray-50"
                    >
                      <Paperclip size={16} className="text-teal-primary" />
                      Upload files
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => setIsUploadMenuOpen(false)}
                      className="font-inter text-12 flex w-full cursor-pointer items-center gap-2.5 border-t border-gray-100 px-4 py-3 text-left text-text-primary hover:bg-gray-50"
                    >
                      <HardDrive size={16} className="text-teal-primary" />
                      Add from drive
                    </button>
                  </div>
                </>
              )}
            </div>

            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              readOnly={isScriptedPhase}
              disabled={isInputDisabled}
              onClick={isScriptedPhase ? handleScriptedTrigger : undefined}
              onChange={(event) => setInputValue(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') handlePrimaryAction()
              }}
              placeholder="Type or speak to input"
              className="font-inter text-12 min-w-0 flex-1 bg-transparent text-text-primary placeholder:text-gray-400 focus:outline-none disabled:cursor-not-allowed"
            />
            <button
              type="button"
              aria-label="Voice input"
              className="shrink-0 cursor-pointer text-teal-primary"
            >
              <Mic size={20} />
            </button>
            <button
              type="button"
              aria-label="Send"
              onClick={handlePrimaryAction}
              disabled={isSendDisabled}
              className="shrink-0 cursor-pointer text-teal-primary transition-opacity disabled:cursor-not-allowed disabled:opacity-30"
            >
              <Send size={20} />
            </button>
          </div>
        )}
      </div>
    </MobileLayout>
  )
}
