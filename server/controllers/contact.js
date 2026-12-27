import { contactSchema } from '../validation/contact.js'

export async function sendMessage(req, res) {
  const result = contactSchema.safeParse(req.body)
  if (!result.success) {
    return res.status(400).json({ message: 'Check all fields and enter a valid email address.' })
  }

  const { RESEND_API_KEY, MAIL_FROM, CONTACT_TO } = process.env
  if (!RESEND_API_KEY || !MAIL_FROM || !CONTACT_TO) {
    return res.status(503).json({ message: 'Email delivery is not configured yet.' })
  }

  const { name, email, subject, message } = result.data
  try {
    // Keep the sender fixed so visitors cannot impersonate another domain.
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(10000),
      headers: {
        Authorization: 'Bearer ' + RESEND_API_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: MAIL_FROM,
        to: [CONTACT_TO],
        reply_to: email,
        subject: '[Portfolio] ' + subject,
        text: name + ' <' + email + '>\n\n' + message
      })
    })
    if (!response.ok || !(await response.json()).id) throw new Error('Email rejected')
    res.status(201).json({ message: '201 Created · Message accepted for delivery. Thanks for reaching out!' })
  } catch {
    res.status(502).json({ message: 'Could not send your message. Please try again later.' })
  }
}
