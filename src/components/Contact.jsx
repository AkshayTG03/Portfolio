import { useState } from 'react'

function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    const form = e.target
    const data = new FormData(form)

    try {
      const res = await fetch('https://formspree.io/f/xnjydzlk', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' }
      })
      if (res.ok) {
        setStatus('sent')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const inputStyle = {
    width: '100%',
    padding: '0.85rem 1rem',
    backgroundColor: 'var(--card)',
    border: '1px solid var(--border)',
    color: 'var(--white)',
    fontFamily: 'Montserrat, sans-serif',
    fontSize: '0.9rem',
    outline: 'none'
  }

  return (
    <section id="contact" style={{ borderTop: '1px solid var(--border)' }}>
      <p className="section-title">Get In Touch</p>
      <h2 className="section-heading">Contact</h2>

      <div style={{ maxWidth: '560px' }}>
        {status === 'sent' ? (
          <div style={{
            padding: '2rem',
            border: '1px solid var(--orange)',
            color: 'var(--orange)',
            fontWeight: 600,
            letterSpacing: '1px'
          }}>
            Message sent. I'll get back to you soon.
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input name="name" type="text" placeholder="Your Name" required style={inputStyle} />
            <input name="email" type="email" placeholder="Your Email" required style={inputStyle} />
            <textarea name="message" placeholder="Your Message" rows={5} required style={{ ...inputStyle, resize: 'vertical' }} />
            <button type="submit" disabled={status === 'sending'} style={{
              padding: '0.85rem 2rem',
              backgroundColor: 'var(--orange)',
              color: 'white',
              border: 'none',
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 700,
              fontSize: '0.75rem',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              cursor: status === 'sending' ? 'not-allowed' : 'pointer',
              opacity: status === 'sending' ? 0.7 : 1,
              alignSelf: 'flex-start'
            }}>
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
            {status === 'error' && (
              <p style={{ color: '#e85', fontSize: '0.85rem' }}>Something went wrong. Try again.</p>
            )}
          </form>
        )}
      </div>
    </section>
  )
}

export default Contact