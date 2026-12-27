import { useState } from 'react'
import { Send } from 'lucide-react'
import { Socials } from './About'

export default function Contact() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  async function sendMessage(event) {
    event.preventDefault()
    const form = event.currentTarget
    setLoading(true)
    setResult(null)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      })
      const data = await response.json()
      setResult({ ok: response.ok, message: data.message })
      if (response.ok) form.reset()
    } catch {
      setResult({ ok: false, message: 'Could not reach the server. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  return <div className="contact">
    <div>
      <h3>Let’s connect.</h3>
      <p>Have an opportunity or a project in mind? I’d love to hear from you.</p>
      <Socials/>
    </div>
    <form onSubmit={sendMessage}>
      <label>Name<input name="name" autoComplete="name" required maxLength="80"/></label>
      <label>Email<input name="email" type="email" autoComplete="email" required maxLength="254"/></label>
      <label>Subject<input name="subject" required maxLength="150"/></label>
      <label>Message<textarea name="message" rows="5" required maxLength="4000"/></label>
      <label hidden>Website<input name="website" tabIndex="-1" autoComplete="off"/></label>
      <button className="button primary" disabled={loading}>{loading ? 'Sending…' : 'Send Message'} <Send/></button>
      <div role="status" className={result?.ok ? 'success' : 'error'}>{result?.message}</div>
    </form>
  </div>
}
