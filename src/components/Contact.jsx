import { useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react'
import SectionLabel from './SectionLabel'
import {
  EMAIL,
  EMAIL_URL,
  WHATSAPP_DISPLAY,
  whatsappUrl,
} from '../data/site'

const projectTypes = [
  'Business website',
  'Web application',
  'Automation / Integration',
  'Technical fix / consultation',
  'Something else',
]

const initialValues = {
  name: '',
  email: '',
  projectType: '',
  description: '',
}

const fieldOrder = ['name', 'email', 'projectType', 'description']

function validate(values) {
  const errors = {}

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.'
  } else if (values.name.trim().length < 2) {
    errors.name = 'Please enter at least two characters.'
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!values.projectType) {
    errors.projectType = 'Please select a project type.'
  }

  if (!values.description.trim()) {
    errors.description = 'Tell us a little about the project.'
  } else if (values.description.trim().length < 20) {
    errors.description = 'A little more detail helps — at least 20 characters.'
  }

  return errors
}

function buildMessage(values) {
  return [
    'Hi Yuzuu Studio!',
    '',
    "I'd like to discuss a project.",
    '',
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Project type: ${values.projectType}`,
    '',
    'Project brief:',
    values.description.trim(),
    '',
    `Thanks,`,
    values.name.trim(),
  ].join('\n')
}

export default function Contact() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)
  const [copied, setCopied] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target

    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))

    if (result) {
      setResult(null)
      setCopied(false)
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = validate(values)
    setErrors(nextErrors)

    const firstInvalid = fieldOrder.find((field) => nextErrors[field])

    if (firstInvalid) {
      setResult(null)
      document.getElementById(`field-${firstInvalid}`)?.focus()
      return
    }

    const message = buildMessage(values)
    const subject = `Project enquiry — ${values.projectType} — ${values.name.trim()}`
    const mailto = `${EMAIL_URL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`

    setResult({
      message,
      mailto,
      whatsapp: whatsappUrl(message),
    })
    setCopied(false)

    try {
      window.location.href = mailto
    } catch {
      // The fallback panel below keeps the enquiry usable.
    }
  }

  const copyMessage = async () => {
    if (!result) return

    try {
      await navigator.clipboard.writeText(result.message)
      setCopied(true)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = result.message
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
    }

    window.setTimeout(() => setCopied(false), 2500)
  }

  return (
    <section
      className="section contact"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="container">
        <div className="contact__grid">
          <div className="contact__intro" data-reveal>
            <SectionLabel index="05">Contact</SectionLabel>
            <h2 className="section-title contact__title" id="contact-title">
              Have something in mind?{' '}
              <br />
              Let&apos;s make it happen.
            </h2>
            <p className="contact__text">
              Tell us what you&apos;re working on. Whether it&apos;s a new
              website, an application or a technical problem, we&apos;d love to
              hear about it.
            </p>

            <div className="contact__actions">
              <a
                className="btn btn--accent"
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={18} strokeWidth={1.75} aria-hidden="true" />
                Start a Conversation
                <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a className="btn btn--outline" href={EMAIL_URL}>
                <Mail size={17} strokeWidth={1.75} aria-hidden="true" />
                Send an Email
              </a>
            </div>

            <div className="contact__details">
              <a
                className="contact-line"
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-line__label">
                  <MessageCircle
                    size={14}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  WhatsApp
                </span>
                <span className="contact-line__value">{WHATSAPP_DISPLAY}</span>
              </a>
              <a className="contact-line" href={EMAIL_URL}>
                <span className="contact-line__label">
                  <Mail size={14} strokeWidth={1.5} aria-hidden="true" />
                  Email
                </span>
                <span className="contact-line__value">{EMAIL}</span>
              </a>
            </div>

            <div className="pricing">
              <p className="pricing__label">Indicative starting points</p>
              <ul>
                <li>
                  <span>Single-page website</span>
                  <span>from ₹1,999</span>
                </li>
                <li>
                  <span>Business website</span>
                  <span>from ₹2,999</span>
                </li>
                <li>
                  <span>Technical fixes</span>
                  <span>from ₹499</span>
                </li>
              </ul>
              <p className="fineprint">
                Introductory pricing. The final quote depends on scope,
                features and timeline.
              </p>
            </div>
          </div>

          <div
            className="contact-form-wrap"
            data-reveal
            style={{ '--reveal-delay': '90ms' }}
          >
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="contact-form__head">
                <h3>Project enquiry</h3>
                <p>
                  Fill this in and we&apos;ll open an email draft addressed to
                  the studio. Nothing is sent automatically.
                </p>
              </div>

              <div className="form-row">
                <div className={`field ${errors.name ? 'has-error' : ''}`}>
                  <label htmlFor="field-name">
                    Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="field-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={values.name}
                    onChange={handleChange}
                    aria-required="true"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                  />
                  {errors.name && (
                    <p className="field__error" id="error-name">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className={`field ${errors.email ? 'has-error' : ''}`}>
                  <label htmlFor="field-email">
                    Email <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="field-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={handleChange}
                    aria-required="true"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                  />
                  {errors.email && (
                    <p className="field__error" id="error-email">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div
                className={`field ${errors.projectType ? 'has-error' : ''}`}
              >
                <label htmlFor="field-projectType">
                  Project type <span aria-hidden="true">*</span>
                </label>
                <select
                  id="field-projectType"
                  name="projectType"
                  className={values.projectType ? undefined : 'is-placeholder'}
                  value={values.projectType}
                  onChange={handleChange}
                  aria-required="true"
                  aria-invalid={Boolean(errors.projectType)}
                  aria-describedby={
                    errors.projectType ? 'error-projectType' : undefined
                  }
                >
                  <option value="" disabled>
                    Select a project type
                  </option>
                  {projectTypes.map((type) => (
                    <option value={type} key={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {errors.projectType && (
                  <p className="field__error" id="error-projectType">
                    {errors.projectType}
                  </p>
                )}
              </div>

              <div
                className={`field ${errors.description ? 'has-error' : ''}`}
              >
                <label htmlFor="field-description">
                  Brief project description <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="field-description"
                  name="description"
                  rows="4"
                  maxLength="1200"
                  placeholder="What are you building, and what would a good outcome look like?"
                  value={values.description}
                  onChange={handleChange}
                  aria-required="true"
                  aria-invalid={Boolean(errors.description)}
                  aria-describedby={
                    errors.description ? 'error-description' : undefined
                  }
                />
                {errors.description && (
                  <p className="field__error" id="error-description">
                    {errors.description}
                  </p>
                )}
              </div>

              <button type="submit" className="btn btn--accent form-submit">
                Create email draft
                <Send size={17} strokeWidth={1.75} aria-hidden="true" />
              </button>
              <p className="form-note">
                Prefer WhatsApp?{' '}
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Message us directly
                </a>
                .
              </p>

              {result && (
                <div className="form-result" role="status" aria-live="polite">
                  <div className="form-result__head">
                    <span className="form-result__icon">
                      <Check size={15} strokeWidth={2} aria-hidden="true" />
                    </span>
                    <div>
                      <h4>Your email draft is ready.</h4>
                      <p>
                        We&apos;ve tried to open your email app with the details
                        filled in. If nothing opened, send it through WhatsApp
                        or copy the message below.
                      </p>
                    </div>
                  </div>

                  <div className="form-result__actions">
                    <a className="btn btn--outline btn--xs" href={result.mailto}>
                      <Mail size={14} strokeWidth={1.75} aria-hidden="true" />
                      Open email app
                    </a>
                    <a
                      className="btn btn--accent btn--xs"
                      href={result.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle
                        size={14}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      Send on WhatsApp
                    </a>
                    <button
                      type="button"
                      className="btn btn--quiet btn--xs"
                      onClick={copyMessage}
                    >
                      {copied ? (
                        <Check size={14} strokeWidth={1.75} aria-hidden="true" />
                      ) : (
                        <Copy size={14} strokeWidth={1.75} aria-hidden="true" />
                      )}
                      {copied ? 'Copied' : 'Copy message'}
                    </button>
                  </div>

                  <p className="fineprint">
                    Or email{' '}
                    <a href={EMAIL_URL}>{EMAIL}</a> directly. If your email app
                    cannot be opened, WhatsApp is the fastest option.
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
