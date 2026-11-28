import { useState, type FormEvent } from 'react'
import { LuSend } from 'react-icons/lu'
import { profile } from '../../data/profile'

type Status = 'idle' | 'sending' | 'success' | 'error'
type Field = 'name' | 'email' | 'message'
type Errors = Partial<Record<Field, string>>

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(values: Record<Field, string>): Errors {
  const errors: Errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!emailPattern.test(values.email.trim())) errors.email = 'Please enter a valid email address.'
  if (values.message.trim().length < 10) errors.message = 'Please write at least 10 characters.'
  if (values.message.length > 2000) errors.message = 'Please keep the message under 2000 characters.'
  return errors
}

const inputClass =
  'glass min-h-12 w-full rounded-2xl px-4 py-3 text-base text-text placeholder:text-muted focus:border-accent'

/** Posts to Netlify Forms. The matching hidden form lives in index.html so Netlify can find it. */
export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Errors>({})

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const values = {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      message: String(data.get('message') ?? ''),
    }

    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    // A bot filled the hidden field: pretend it worked and send nothing.
    if (data.get('bot-field')) {
      setStatus('success')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ 'form-name': 'contact', ...values }).toString(),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('success')
      e.currentTarget.reset()
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="glass rounded-3xl p-8">
        <h3 className="font-display text-2xl font-semibold">Message sent</h3>
        <p className="mt-2 text-muted">Thanks for reaching out. I will reply as soon as I can.</p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-5 min-h-11 rounded-full border border-line px-5 text-sm font-medium hover:border-accent hover:text-accent"
        >
          Send another message
        </button>
      </div>
    )
  }

  const fields: { name: Field; label: string; type: string; autoComplete: string }[] = [
    { name: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
    { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  ]

  return (
    <form onSubmit={onSubmit} noValidate className="glass flex flex-col gap-5 rounded-3xl p-6 md:p-8">
      {/* Honeypot: invisible to people, tempting to bots. */}
      <div className="hidden" aria-hidden="true">
        <label>
          Leave this empty
          <input type="text" name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {fields.map((f) => (
        <div key={f.name} className="flex flex-col gap-2">
          <label htmlFor={`contact-${f.name}`} className="text-sm font-medium">
            {f.label}
          </label>
          <input
            id={`contact-${f.name}`}
            name={f.name}
            type={f.type}
            autoComplete={f.autoComplete}
            required
            aria-invalid={errors[f.name] ? true : undefined}
            aria-describedby={errors[f.name] ? `contact-${f.name}-error` : undefined}
            className={inputClass}
          />
          {errors[f.name] && (
            <p id={`contact-${f.name}-error`} className="text-sm text-danger">
              {errors[f.name]}
            </p>
          )}
        </div>
      ))}

      <div className="flex flex-col gap-2">
        <label htmlFor="contact-message" className="text-sm font-medium">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          maxLength={2000}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className={inputClass}
        />
        {errors.message && (
          <p id="contact-message-error" className="text-sm text-danger">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 font-medium text-accent-contrast transition hover:brightness-110 disabled:opacity-60"
      >
        <LuSend aria-hidden size={18} /> {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>

      {status === 'error' && (
        <p role="alert" className="text-sm text-danger">
          Something went wrong and your message was not sent. Please email me directly at{' '}
          <a href={`mailto:${profile.email}`} className="underline">
            {profile.email}
          </a>
          .
        </p>
      )}
    </form>
  )
}
