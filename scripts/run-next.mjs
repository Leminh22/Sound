import { spawn } from 'node:child_process'
import { createRequire } from 'node:module'
import process from 'node:process'

const command = process.argv[2]
if (!['dev', 'start'].includes(command)) {
  throw new Error('Usage: node scripts/run-next.mjs <dev|start>')
}

const require = createRequire(import.meta.url)
const nextCLI = require.resolve('next/dist/bin/next')
const args = [command]

if (command === 'dev') {
  args.push('--port', process.env.PORT || '3000')
  args.push('--hostname', process.env.FIGMA_DEV_SERVER_HOST || '0.0.0.0')
}

const env = {
  ...process.env,
  NODE_OPTIONS: [process.env.NODE_OPTIONS, '--no-deprecation'].filter(Boolean).join(' '),
}

const child = spawn(process.execPath, [nextCLI, ...args], {
  env,
  stdio: 'inherit',
  windowsHide: true,
})

child.on('error', (error) => {
  console.error(`Could not start Next.js: ${error.message}`)
  process.exitCode = 1
})
child.on('exit', (code, signal) => {
  process.exitCode = code ?? (signal ? 1 : 0)
})
