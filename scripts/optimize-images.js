import sharp from 'sharp'
import { mkdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = resolve(__dirname, '..')
const outDir = resolve(root, 'src/assets/img')
mkdirSync(outDir, { recursive: true })

// source -> output basename, with the max display width we actually need.
const jobs = [
  { src: 'public/hero section bg.png', out: 'hero', width: 1920 },
  { src: 'public/brushyyy.png', out: 'brush', width: 1400 },
  { src: 'public/types of brush.png', out: 'brush-types', width: 1400 },
  { src: 'public/image1.png', out: 'image1', width: 1200 },
  { src: 'public/image2.png', out: 'image2', width: 1200 },
  { src: 'public/image3.png', out: 'image3', width: 1200 },
]

for (const job of jobs) {
  const input = resolve(root, job.src)
  const base = sharp(input).resize({ width: job.width, withoutEnlargement: true })
  await base
    .clone()
    .webp({ quality: 72, effort: 6 })
    .toFile(resolve(outDir, `${job.out}.webp`))
  // small blurred placeholder for LQIP if needed later
  const meta = await sharp(input).metadata()
  console.log(`${job.out}.webp  <- ${job.src} (${meta.width}x${meta.height} -> w${job.width})`)
}
console.log('done')
