import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'
import { profile } from '../client/src/data/portfolio.js'

const dist = new URL('../client/dist/', import.meta.url)
const html = await readFile(new URL('index.html', dist), 'utf8')
const entries = await readdir(dist, { recursive: true })
const files = entries.map(file => file.replaceAll('\\', '/'))

// Check exact capitalization even on Windows, before deploying to Linux.
const assets = [profile.resume, profile.photo, ...Array.from(
  html.matchAll(/(?:href|src)="(\/[^"]+)"/g), match => match[1]
)]
for (const path of assets.filter(Boolean)) {
  assert.ok(files.includes(path.slice(1)), 'Missing asset ' + path)
}
for (const file of files) {
  assert.doesNotMatch(file, /(^|[\\/])\.env(\.|$)/)
  if (process.env.RESEND_API_KEY && /\.(js|css|html)$/.test(file)) {
    const contents = await readFile(new URL(file, dist), 'utf8')
    assert.ok(!contents.includes(process.env.RESEND_API_KEY), 'Email key found in build')
  }
}
console.log('Production assets and environment checks passed.')
