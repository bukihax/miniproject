import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'

const initialForm = { name: '', email: '', subject: '', message: '' }

function validate(fields) {
  const errors = {}
  if (!fields.name.trim()) errors.name = 'Name is required'
  if (!fields.email.trim()) {
    errors.email = 'Email is required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = 'Enter a valid email address'
  }
  if (!fields.subject.trim()) errors.subject = 'Subject is required'
  if (!fields.message.trim()) errors.message = 'Message is required'
  else if (fields.message.trim().length < 20) errors.message = 'Message must be at least 20 characters'
  return errors
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }
    setStatus('sending')
    // Simulate form submission (replace with EmailJS or a backend endpoint)
    await new Promise((r) => setTimeout(r, 1200))
    setStatus('success')
    setForm(initialForm)
  }

  const inputClass = (field) =>
    `w-full bg-card border rounded-lg px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:ring-1 transition-colors ${
      errors[field]
        ? 'border-red-500 focus:ring-red-500'
        : 'border-white/10 focus:border-accent focus:ring-accent'
    }`

  return (
    <section className="pt-28 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          label="Let's Talk"
          title="Contact Me"
          subtitle="Have a project in mind or just want to say hi? Drop me a message."
        />

        <div className="grid md:grid-cols-2 gap-12">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-gray-400 leading-relaxed">
              I'm open to freelance work, collaborations, and full-time opportunities. My inbox is always open.
            </p>

            {[
              { icon: '✉️', label: 'Email', value: 'ad481930@ucf.edu', href: 'mailto:ad481930@ucf.edu' },
              { icon: '🐙', label: 'GitHub', value: 'github.com/bukihax', href: 'https://github.com/bukihax' },
              { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/adebukola', href: 'https://linkedin.com' },
            ].map(({ icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="w-10 h-10 rounded-lg bg-card border border-white/5 flex items-center justify-center text-lg group-hover:border-accent/40 transition-colors">
                  {icon}
                </div>
                <div>
                  <p className="text-xs text-gray-500">{label}</p>
                  <p className="text-sm text-gray-300 group-hover:text-accent transition-colors">{value}</p>
                </div>
              </a>
            ))}
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            noValidate
            className="space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                  className={inputClass('name')}
                />
                {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={handleChange}
                  className={inputClass('email')}
                />
                {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
              </div>
            </div>

            <div>
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={form.subject}
                onChange={handleChange}
                className={inputClass('subject')}
              />
              {errors.subject && <p className="text-xs text-red-400 mt-1">{errors.subject}</p>}
            </div>

            <div>
              <textarea
                name="message"
                rows={5}
                placeholder="Tell me about your project..."
                value={form.message}
                onChange={handleChange}
                className={`${inputClass('message')} resize-none`}
              />
              {errors.message && <p className="text-xs text-red-400 mt-1">{errors.message}</p>}
            </div>

            <button
              type="submit"
              disabled={status === 'sending' || status === 'success'}
              className="w-full py-3 bg-accent text-white font-semibold rounded-lg hover:bg-red-700 disabled:opacity-60 transition-colors"
            >
              {status === 'sending'
                ? 'Sending…'
                : status === 'success'
                ? '✓ Message Sent!'
                : 'Send Message'}
            </button>

            {status === 'error' && (
              <p className="text-sm text-red-400 text-center">Something went wrong. Please try again.</p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
