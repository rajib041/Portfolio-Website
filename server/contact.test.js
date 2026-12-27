import test from 'node:test'
import assert from 'node:assert/strict'
import express from 'express'
import contactRoutes from './routes/contact.js'
import { contactSchema } from './validation/contact.js'

test('contact validation rejects whitespace, header injection and oversized messages', () => {
  const form = { name: 'Guest', email: 'guest@example.com', subject: 'Hello', message: 'Hi' }
  for (const invalid of [{ name: '  ' }, { subject: 'Hi\r\nBcc: test@example.com' },
    { message: 'x'.repeat(4001) }, { message: '   ' }]) {
    assert.equal(contactSchema.safeParse({ ...form, ...invalid }).success, false)
  }
})

test('contact API handles invalid, spam, unconfigured, accepted, failed and limited requests', async t => {
  const app = express()
  app.use('/api/contact', contactRoutes)
  const server = app.listen(0, '127.0.0.1')
  await new Promise(resolve => server.once('listening', resolve))
  t.after(() => server.close())

  // Use real HTTP locally and mock only the outgoing email request.
  const localFetch = globalThis.fetch
  const form = { name: 'Test', email: 'test@example.com', subject: 'Test', message: 'Hello' }
  async function post(fields) {
    const response = await localFetch('http://127.0.0.1:' + server.address().port + '/api/contact', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, ...fields })
    })
    return response.status
  }

  delete process.env.RESEND_API_KEY
  const mail = t.mock.method(globalThis, 'fetch', async () => Response.json({ id: 'test' }))
  assert.equal(await post({ email: 'bad' }), 400)
  assert.equal(await post({ website: 'bot' }), 400)
  assert.equal(await post(), 503)
  assert.equal(mail.mock.callCount(), 0)

  process.env.RESEND_API_KEY = 'test'
  process.env.MAIL_FROM = 'from@example.com'
  process.env.CONTACT_TO = 'to@example.com'
  assert.equal(await post(), 201)
  const payload = JSON.parse(mail.mock.calls[0].arguments[1].body)
  assert.equal(payload.reply_to, form.email)
  assert.deepEqual(payload.to, ['to@example.com'])
  mail.mock.mockImplementation(async () => Response.json({}, { status: 403 }))
  assert.equal(await post(), 502)
  assert.equal(await post(), 429)
  assert.equal(mail.mock.callCount(), 2)
})
