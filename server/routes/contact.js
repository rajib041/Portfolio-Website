import express from 'express'
import { rateLimit } from 'express-rate-limit'
import { sendMessage } from '../controllers/contact.js'

const router = express.Router()
const limit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many requests. Try again in 15 minutes.' }
})

router.post('/', limit, express.json({ limit: '32kb' }), sendMessage)
export default router
