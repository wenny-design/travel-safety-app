import { useRef, useState } from 'react'
import { Check, ChevronLeft, HelpCircle } from 'lucide-react'
import MobileLayout from '../components/MobileLayout'

interface EmergencyContactsPageProps {
  onBack: () => void
}

interface Contact {
  id: string
  name: string
  phone: string
  notes: string
}

type ModalState = { mode: 'add' } | { mode: 'edit'; contactId: string } | null

type ConfirmAction =
  | { type: 'discard' }
  | { type: 'delete'; contactId: string }
  | { type: 'make-primary'; contactId: string }
  | null

const INITIAL_CONTACTS: Contact[] = [
  {
    id: 'contact-victoria',
    name: 'Victoria',
    phone: '(555) 234-5678',
    notes: 'Sister — knows my daily schedule.',
  },
  {
    id: 'contact-daniel',
    name: 'Daniel',
    phone: '(555) 987-6543',
    notes: '',
  },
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

export default function EmergencyContactsPage({ onBack }: EmergencyContactsPageProps) {
  const [contacts, setContacts] = useState<Contact[]>(INITIAL_CONTACTS)
  const [primaryId, setPrimaryId] = useState<string>(INITIAL_CONTACTS[0].id)
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [isInfoOpen, setIsInfoOpen] = useState(false)

  const [modal, setModal] = useState<ModalState>(null)
  const [formName, setFormName] = useState('')
  const [formPhone, setFormPhone] = useState('')
  const [formNotes, setFormNotes] = useState('')

  const [confirmAction, setConfirmAction] = useState<ConfirmAction>(null)

  const idRef = useRef(0)
  function nextId() {
    idRef.current += 1
    return `contact-new-${idRef.current}`
  }

  const primaryContact = contacts.find((contact) => contact.id === primaryId) ?? null
  const otherContacts = contacts.filter((contact) => contact.id !== primaryId)

  function openAddModal() {
    setFormName('')
    setFormPhone('')
    setFormNotes('')
    setModal({ mode: 'add' })
  }

  function openEditModal(contact: Contact) {
    setFormName(contact.name)
    setFormPhone(contact.phone)
    setFormNotes(contact.notes)
    setModal({ mode: 'edit', contactId: contact.id })
  }

  function requestCloseModal() {
    setConfirmAction({ type: 'discard' })
  }

  function handleSave() {
    const trimmedName = formName.trim()
    const trimmedPhone = formPhone.trim()
    if (!trimmedName || !trimmedPhone || !modal) return

    if (modal.mode === 'edit') {
      setContacts((prev) =>
        prev.map((contact) =>
          contact.id === modal.contactId
            ? { ...contact, name: trimmedName, phone: trimmedPhone, notes: formNotes.trim() }
            : contact,
        ),
      )
    } else {
      const newContact: Contact = {
        id: nextId(),
        name: trimmedName,
        phone: trimmedPhone,
        notes: formNotes.trim(),
      }
      setContacts((prev) => [...prev, newContact])
      if (contacts.length === 0) {
        setPrimaryId(newContact.id)
      }
    }
    setModal(null)
  }

  function requestDelete(contactId: string) {
    setConfirmAction({ type: 'delete', contactId })
  }

  function requestMakePrimary(contactId: string) {
    setConfirmAction({ type: 'make-primary', contactId })
  }

  function handleConfirmAction() {
    if (!confirmAction) return

    if (confirmAction.type === 'discard') {
      setModal(null)
    } else if (confirmAction.type === 'delete') {
      const remaining = contacts.filter((contact) => contact.id !== confirmAction.contactId)
      setContacts(remaining)
      if (primaryId === confirmAction.contactId) {
        setPrimaryId(remaining[0]?.id ?? '')
      }
      if (expandedId === confirmAction.contactId) {
        setExpandedId(null)
      }
    } else if (confirmAction.type === 'make-primary') {
      setPrimaryId(confirmAction.contactId)
      setExpandedId(null)
    }

    setConfirmAction(null)
  }

  const confirmContent = getConfirmContent(confirmAction, contacts)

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
        <h1 className="font-inter text-16 font-semibold text-text-primary">Emergency Contacts</h1>
        <span className="w-6" aria-hidden />
      </header>

      <div className="mt-2 flex flex-col gap-6 px-6">
        <section>
          <div className="flex items-center gap-1.5">
            <h2 className="font-inter text-12 font-semibold tracking-wide text-gray-400 uppercase">
              Primary contact
            </h2>
            <button
              type="button"
              aria-label="What does primary contact mean?"
              onClick={() => setIsInfoOpen(true)}
              className="cursor-pointer text-teal-primary"
            >
              <HelpCircle size={14} />
            </button>
          </div>

          {primaryContact ? (
            <div className="mt-2 rounded-2xl border border-teal-primary bg-white p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-inter text-14 font-semibold text-text-primary">
                    {primaryContact.name}
                  </p>
                  <p className="font-inter text-12 mt-0.5 text-text-primary">
                    {primaryContact.phone}
                  </p>
                  {primaryContact.notes && (
                    <p className="font-inter text-12 mt-1 leading-relaxed text-gray-500">
                      {primaryContact.notes}
                    </p>
                  )}
                </div>
                <span className="font-inter text-10 flex shrink-0 items-center gap-1 rounded-full bg-teal-light px-2.5 py-1 font-medium text-teal-primary">
                  <Check size={12} />
                  Primary
                </span>
              </div>

              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => openEditModal(primaryContact)}
                  className="font-inter text-12 cursor-pointer rounded-full border border-teal-primary px-4 py-1.5 font-medium text-teal-primary transition-colors hover:bg-teal-light"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => requestDelete(primaryContact.id)}
                  className="font-inter text-12 cursor-pointer rounded-full border border-red-200 px-4 py-1.5 font-medium text-red-500 transition-colors hover:bg-red-50"
                >
                  Delete
                </button>
              </div>
            </div>
          ) : (
            <p className="font-inter text-12 mt-2 text-gray-400">
              No emergency contacts yet. Add one below to get started.
            </p>
          )}
        </section>

        {otherContacts.length > 0 && (
          <section>
            <h2 className="font-inter text-12 font-semibold tracking-wide text-gray-400 uppercase">
              Other contact(s)
            </h2>

            <ul className="mt-2 ml-4 flex flex-col gap-2 border-l border-gray-200 pl-4">
              {otherContacts.map((contact) => {
                const isExpanded = expandedId === contact.id
                return (
                  <li
                    key={contact.id}
                    className="rounded-2xl border border-gray-200 bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : contact.id)}
                      aria-expanded={isExpanded}
                      className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left"
                    >
                      <span className="font-inter text-14 font-medium text-text-primary">
                        {contact.name}
                      </span>
                      <ChevronLeft
                        size={16}
                        className={`shrink-0 text-gray-400 transition-transform ${
                          isExpanded ? 'rotate-90' : '-rotate-90'
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="px-4 pb-4">
                        <p className="font-inter text-12 text-text-primary">{contact.phone}</p>
                        {contact.notes && (
                          <p className="font-inter text-12 mt-1 leading-relaxed text-gray-500">
                            {contact.notes}
                          </p>
                        )}

                        <div className="mt-3 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => requestMakePrimary(contact.id)}
                            className="font-inter text-12 cursor-pointer rounded-full border border-teal-primary px-4 py-1.5 font-medium text-teal-primary transition-colors hover:bg-teal-light"
                          >
                            Set as Primary
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditModal(contact)}
                            className="font-inter text-12 cursor-pointer rounded-full border border-gray-300 px-4 py-1.5 font-medium text-text-primary transition-colors hover:bg-gray-100"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => requestDelete(contact.id)}
                            className="font-inter text-12 cursor-pointer rounded-full border border-red-200 px-4 py-1.5 font-medium text-red-500 transition-colors hover:bg-red-50"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          </section>
        )}

        <button
          type="button"
          onClick={openAddModal}
          className="font-inter text-16 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-teal-primary px-6 py-3.5 font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
        >
          Add Contact
        </button>
      </div>

      {isInfoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Primary contact information"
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
              <p className="font-inter text-14 pt-1.5 leading-relaxed text-text-primary">
                Your primary contact is notified first if you miss a check-in and can see
                your live trip status. You can only have one primary contact at a time.
              </p>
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

      {modal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={modal.mode === 'add' ? 'Add contact' : 'Edit contact'}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-6"
          onClick={requestCloseModal}
        >
          <div
            className="w-full max-w-sm rounded-3xl bg-white p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-inter text-16 font-semibold text-text-primary">
                {modal.mode === 'add' ? 'Add Contact' : 'Edit Contact'}
              </h2>
              <button
                type="button"
                aria-label="Close"
                onClick={requestCloseModal}
                className="font-inter text-18 cursor-pointer leading-none text-gray-400 hover:text-text-primary"
              >
                &times;
              </button>
            </div>

            <div className="mt-4 flex flex-col gap-4">
              <div>
                <FieldLabel>Name</FieldLabel>
                <input
                  type="text"
                  value={formName}
                  onChange={(event) => setFormName(event.target.value)}
                  placeholder={modal.mode === 'add' ? 'e.g. Victoria' : undefined}
                  className={inputClassName}
                />
              </div>
              <div>
                <FieldLabel>Phone Number</FieldLabel>
                <input
                  type="tel"
                  value={formPhone}
                  onChange={(event) => setFormPhone(event.target.value)}
                  placeholder={modal.mode === 'add' ? 'e.g. (555) 123-4567' : undefined}
                  className={inputClassName}
                />
              </div>
              <div>
                <FieldLabel>Notes (optional)</FieldLabel>
                <textarea
                  value={formNotes}
                  onChange={(event) => setFormNotes(event.target.value)}
                  placeholder={modal.mode === 'add' ? 'e.g. Neighbor, has a spare key' : undefined}
                  rows={3}
                  className={`${inputClassName} resize-none`}
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2">
              <button
                type="button"
                onClick={handleSave}
                disabled={!formName.trim() || !formPhone.trim()}
                className="font-inter text-14 flex w-full cursor-pointer items-center justify-center rounded-full bg-teal-primary px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Save Changes
              </button>
              <button
                type="button"
                onClick={requestCloseModal}
                className="font-inter text-14 flex w-full cursor-pointer items-center justify-center rounded-full border border-gray-200 px-6 py-3 font-medium text-text-primary transition-colors hover:bg-gray-100"
              >
                Discard
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmAction && (
        <div
          role="alertdialog"
          aria-modal="true"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 px-6"
          onClick={() => setConfirmAction(null)}
        >
          <div
            className="w-full max-w-xs rounded-3xl bg-white p-6 text-center"
            onClick={(event) => event.stopPropagation()}
          >
            <p className="font-inter text-14 leading-relaxed text-text-primary">
              {confirmContent.message}
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <button
                type="button"
                onClick={handleConfirmAction}
                className={`font-inter text-14 w-full cursor-pointer rounded-full px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90 ${
                  confirmAction.type === 'delete' ? 'bg-red-500' : 'bg-teal-primary'
                }`}
              >
                {confirmContent.confirmLabel}
              </button>
              <button
                type="button"
                onClick={() => setConfirmAction(null)}
                className="font-inter text-14 w-full cursor-pointer rounded-full border border-gray-200 px-6 py-3 font-medium text-text-primary transition-colors hover:bg-gray-100"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </MobileLayout>
  )
}

function getConfirmContent(
  confirmAction: ConfirmAction,
  contacts: Contact[],
): { message: string; confirmLabel: string } {
  if (!confirmAction) return { message: '', confirmLabel: '' }

  if (confirmAction.type === 'discard') {
    return {
      message: 'Discard changes? Any unsaved edits will be lost.',
      confirmLabel: 'Discard Changes',
    }
  }

  if (confirmAction.type === 'delete') {
    const contact = contacts.find((item) => item.id === confirmAction.contactId)
    return {
      message: `Delete ${contact?.name ?? 'this contact'}? This will remove them from your emergency contacts.`,
      confirmLabel: 'Delete Contact',
    }
  }

  const contact = contacts.find((item) => item.id === confirmAction.contactId)
  return {
    message: `Make ${contact?.name ?? 'this contact'} your primary emergency contact?`,
    confirmLabel: 'Set as Primary',
  }
}
