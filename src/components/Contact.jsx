import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, CheckCircle2, Mail, Send } from 'lucide-react'
import { profile, emailIsPlaceholder } from '../data/profile'
import { GithubIcon, LinkedinIcon, Reveal, SafeLink, SectionHeading } from './ui'

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Please enter your name.'
  if (!v.email.trim()) e.email = 'Please enter your email.'
  else if (!emailRe.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (!v.subject.trim()) e.subject = 'Please add a subject.'
  if (v.message.trim().length < 10) e.message = 'Message should be at least 10 characters.'
  return e
}

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)

  const change = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const submit = (e) => {
    e.preventDefault()
    const er = validate(values)
    setErrors(er)
    if (Object.keys(er).length) {
      setStatus({ type: 'error', text: 'Please fix the highlighted fields.' })
      return
    }
    const body = `${values.message.trim()}\n\nâ€” ${values.name.trim()} (${values.email.trim()})`
    const href = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(body)}`
    window.location.href = href
    setStatus({ type: 'success', text: 'Opening your email app with the message ready to send. If nothing opens, email me directly at ' + profile.email + '.' })
  }

  const field = (name, label, props = {}) => (
    <div className={`field ${errors[name] ? 'has-error' : ''}`}>
      <label htmlFor={`c-${name}`}>{label}</label>
      {props.textarea ? (
        <textarea id={`c-${name}`} name={name} rows={5} value={values[name]} onChange={change} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `e-${name}` : undefined} required />
      ) : (
        <input id={`c-${name}`} name={name} type={props.type || 'text'} autoComplete={props.ac} value={values[name]} onChange={change} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `e-${name}` : undefined} required />
      )}
      {errors[name] && <span className="err" id={`e-${name}`} role="alert">{errors[name]}</span>}
    </div>
  )

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-grid">
          <div>
            <SectionHeading index="07" label="Contact" title="Let's Build Something Meaningful.">
              I&apos;m always interested in connecting with people, exploring opportunities, and working on interesting technology projects.
            </SectionHeading>
            <Reveal className="contact-links">
              <a href={`mailto:${profile.email}`} className="contact-link card">
                <span className="icon-box"><Mail size={20} /></span>
                <span><small>Email</small>{profile.email}</span>
              </a>
              <a href={`mailto:${profile.emailAlt}`} className="contact-link card">
                <span className="icon-box"><Mail size={20} /></span>
                <span><small>Email (alt)</small>{profile.emailAlt}</span>
              </a>
              <SafeLink href={profile.github} className="contact-link card" soon="Add your GitHub URL in src/data/profile.js">
                <span className="icon-box"><GithubIcon width={20} height={20} /></span>
                <span><small>GitHub</small>{profile.github ? profile.github.replace(/^https?:\/\//, '') : 'Link coming soon'}</span>
              </SafeLink>
              <SafeLink href={profile.linkedin} className="contact-link card" soon="Add your LinkedIn URL in src/data/profile.js">
                <span className="icon-box"><LinkedinIcon width={20} height={20} /></span>
                <span><small>LinkedIn</small>{profile.linkedin ? profile.linkedin.replace(/^https?:\/\/(www\.)?/, '') : 'Link coming soon'}</span>
              </SafeLink>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <form className="card form" onSubmit={submit} noValidate>
              <div className="form-row">
                {field('name', 'Name', { ac: 'name' })}
                {field('email', 'Email', { type: 'email', ac: 'email' })}
              </div>
              {field('subject', 'Subject')}
              {field('message', 'Message', { textarea: true })}
              <button type="submit" className="btn btn-primary btn-block">
                Send Message <Send size={16} />
              </button>
              <AnimatePresence mode="wait">
                {status && (
                  <motion.p key={status.type + status.text} className={`form-status ${status.type}`} role="status" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    {status.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
                    <span>{status.text}</span>
                  </motion.p>
                )}
              </AnimatePresence>
              <p className="form-note">
                This form opens your email app via <code>mailto:</code> â€” no data is stored on any server.
                {emailIsPlaceholder && ' (Site owner: set your real email in src/data/profile.js.)'}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
