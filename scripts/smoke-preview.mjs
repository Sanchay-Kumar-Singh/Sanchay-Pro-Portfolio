import { spawn } from 'node:child_process'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'

const require = createRequire(import.meta.url)
const viteCli = join(dirname(require.resolve('vite')), '..', '..', 'bin', 'vite.js')
const port = 4174
const origin = `http://127.0.0.1:${port}`
const server = spawn(process.execPath, [viteCli, 'preview', '--host', '127.0.0.1', `--port=${port}`], { stdio: 'ignore' })

try {
  let page
  for (let attempt = 0; attempt < 40; attempt += 1) {
    try {
      page = await fetch(`${origin}/`)
      if (page.ok) break
    } catch {}
    await delay(250)
  }

  if (!page?.ok) throw new Error('The preview server did not return HTTP 200.')
  const html = await page.text()
  const appAssets = [...html.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g)].map((match) => match[1])
  const publicAssets = [
    '/images/sanchay-profile.webp',
    '/images/project1.webp', '/images/project2.webp', '/images/project4.webp',
    '/images/project6.webp', '/images/project7.webp', '/images/project8.webp', '/images/project9.webp',
    '/images/cert-ai.webp', '/images/cert-data.webp', '/images/cert-java.webp', '/images/cert-tcs.webp',
    '/Sanchay_Kumar_Singh_Resume_2026.pdf', '/favicon.png',
  ]
  const checks = await Promise.all([...appAssets, ...publicAssets].map(async (path) => {
    const response = await fetch(new URL(path, origin))
    return { path, status: response.status }
  }))
  const failed = checks.filter(({ status }) => status !== 200)
  if (!html.includes('<title>Sanchay Kumar Singh — Full-Stack Developer</title>')) failed.push({ path: 'page title', status: 'missing' })
  if (failed.length) throw new Error(`Preview checks failed: ${JSON.stringify(failed)}`)

  console.log(`Preview check passed: page plus ${checks.length} app and public assets returned HTTP 200.`)
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
} finally {
  server.kill()
}
