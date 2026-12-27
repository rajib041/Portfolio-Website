import express from 'express'
import { fileURLToPath } from 'node:url'
import contactRoutes from './routes/contact.js'

const app = express()
app.disable('x-powered-by')
if (process.env.TRUST_PROXY_HOPS) app.set('trust proxy', Number(process.env.TRUST_PROXY_HOPS))

app.use((req, res, next) => {
  res.set('X-Content-Type-Options', 'nosniff')
  res.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  next()
})

app.use('/api/contact', contactRoutes)
app.use(express.static(fileURLToPath(new URL('../client/dist/', import.meta.url))))

app.use((error, req, res, next) => {
  if (error.type === 'entity.too.large') return res.status(413).json({ message: 'Message too large.' })
  if (error.status === 400) return res.status(400).json({ message: 'Invalid request.' })
  res.status(500).json({ message: 'Server error. Please try again later.' })
})

const port = process.env.PORT || 3000
app.listen(port, () => console.log('Portfolio server listening on port ' + port))
