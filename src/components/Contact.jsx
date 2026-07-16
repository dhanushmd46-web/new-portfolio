import { useState } from 'react'
import './Contact.css'

const contactItems = [
  {
    icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16z"/></svg>),
    label: 'Phone', value: '7330812582', href: 'tel:7330812582',
  },
  {
    icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>),
    label: 'Email', value: 'dhanushmd46@gmail.com', href: 'mailto:dhanushmd46@gmail.com',
  },
  {
    icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>),
    label: 'GitHub', value: 'github.com/dhanushmd46-web', href: 'https://github.com/dhanushmd46-web',
  },
  {
    icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>),
    label: 'LinkedIn', value: 'linkedin.com/in/dhanush-md', href: 'https://linkedin.com/in/dhanush-md',
  },
  {
    icon: (<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>),
    label: 'Location', value: 'Kuppam, Andhra Pradesh', href: null,
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      const mailtoLink = `mailto:dhanushmd46@gmail.com?subject=${encodeURIComponent(form.subject || 'Portfolio Contact')}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`
      window.location.href = mailtoLink
      setLoading(false)
      setSubmitted(true)
      setTimeout(() => setSubmitted(false), 4000)
    }, 800)
  }

  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="contact__header">
          <p className="section-label">Get In Touch</p>
          <h2 className="section-title">Let's <span>Connect</span></h2>
          <div className="section-divider" />
          <p className="contact__subtitle">
            I'm actively seeking new opportunities. Whether you have a question,
            a project in mind, or just want to say hello — my inbox is always open!
          </p>
        </div>

        <div className="contact__layout">
          {/* Left: contact info */}
          <div className="contact__info">
            <div className="contact__info-intro">
              <h3 className="contact__info-title">Contact Information</h3>
              <p className="contact__info-desc">Feel free to reach out through any of the following channels. I typically respond within 24 hours.</p>
            </div>

            <div className="contact__items">
              {contactItems.map((item, i) => (
                <div className="contact__item" key={i}>
                  <div className="contact__item-icon">{item.icon}</div>
                  <div>
                    <p className="contact__item-label">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="contact__item-value" target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{item.value}</a>
                    ) : (
                      <span className="contact__item-value">{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="contact__availability">
              <div className="contact__avail-dot" />
              <div>
                <p className="contact__avail-title">Available for Work</p>
                <p className="contact__avail-desc">Open to full-time & freelance opportunities</p>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="contact__form-wrapper">
            {submitted ? (
              <div className="contact__success">
                <div className="contact__success-icon">✅</div>
                <h3>Message Sent!</h3>
                <p>Your email client should have opened. Thank you for reaching out — Dhanush will get back to you soon!</p>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit} id="contact-form">
                <div className="contact__form-row">
                  <div className="contact__field">
                    <label className="contact__label" htmlFor="contact-name">Your Name</label>
                    <input id="contact-name" type="text" name="name" value={form.name} onChange={handleChange} placeholder="John Doe" className="contact__input" required />
                  </div>
                  <div className="contact__field">
                    <label className="contact__label" htmlFor="contact-email">Email Address</label>
                    <input id="contact-email" type="email" name="email" value={form.email} onChange={handleChange} placeholder="john@example.com" className="contact__input" required />
                  </div>
                </div>
                <div className="contact__field">
                  <label className="contact__label" htmlFor="contact-subject">Subject</label>
                  <input id="contact-subject" type="text" name="subject" value={form.subject} onChange={handleChange} placeholder="Job Opportunity / Project Inquiry" className="contact__input" />
                </div>
                <div className="contact__field">
                  <label className="contact__label" htmlFor="contact-message">Message</label>
                  <textarea id="contact-message" name="message" value={form.message} onChange={handleChange} placeholder="Tell me about the opportunity or project..." className="contact__textarea" rows={5} required />
                </div>
                <button type="submit" className="btn btn-primary contact__submit" id="contact-submit" disabled={loading}>
                  {loading ? (
                    <><span className="contact__spinner" />Sending...</>
                  ) : (
                    <><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>Send Message</>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
