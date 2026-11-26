import { cp, mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const output = path.join(root, 'dist', 'github-pages')
await rm(output, { recursive: true, force: true })
await mkdir(path.join(output, 'data'), { recursive: true })
await mkdir(path.join(output, 'images'), { recursive: true })
await mkdir(path.join(output, 'music'), { recursive: true })
await cp(path.join(root, 'github-pages'), output, { recursive: true })
await cp(path.join(root, 'src/soundwave/data/songs.json'), path.join(output, 'data/songs.json'))
await cp(path.join(root, 'public/images'), path.join(output, 'images'), { recursive: true })
await cp(path.join(root, 'public/music'), path.join(output, 'music'), { recursive: true })
const favicon = await readFile(path.join(root, 'public/favicon.svg'))
await writeFile(path.join(output, 'images/favicon.svg'), favicon)
const songs = JSON.parse(await readFile(path.join(output, 'data/songs.json'), 'utf8'))
for (const song of songs) {
  for (const field of ['cover', 'audio']) {
    const relative = song[field]?.replace(/^\//, '')
    if (!relative || relative.includes('..')) throw new Error(`Invalid ${field} path for song ${song.id}`)
    const file = path.join(output, relative)
    if ((await stat(file)).size === 0) throw new Error(`Empty ${field} asset for song ${song.id}`)
  }
}
console.log(`GitHub Pages site assembled at ${path.relative(root, output)}`)
