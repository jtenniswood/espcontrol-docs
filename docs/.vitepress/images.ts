import { mkdir, readdir } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import type { MarkdownRenderer } from 'vitepress'

const directory = fileURLToPath(new URL('../public/images/', import.meta.url))
const sizes = '(min-width: 1440px) 688px, (min-width: 960px) 624px, (min-width: 768px) 688px, calc(100vw - 48px)'
const output = fileURLToPath(new URL('./responsive/', import.meta.url))

async function imageInfo(name: string) {
  const source = join(directory, name)
  const { width, height } = (await sharp(source).metadata()).autoOrient
  // The homepage already has its own image sizes. Keep PNG screenshots lossless.
  if (process.env.NODE_ENV !== 'production' || width < 1440 || name.startsWith('home_screen_hero') || /\.png$/i.test(name)) {
    return { width, height }
  }

  const candidates = await Promise.all([480, 688, 960, 1440].map(async size => {
    const file = `${name}-${size}.webp`
    await sharp(source).autoOrient().resize(size).webp({ quality: 85 }).toFile(join(output, file))
    return `/.vitepress/responsive/${file} ${size}w`
  }))
  return { width, height, srcset: candidates.join(', ') }
}

// Markdown rendering is synchronous. Prepare assets before Vite resolves and hashes the URLs.
const files = (await readdir(directory)).filter(name => /\.(png|jpe?g|webp)$/i.test(name))
if (process.env.NODE_ENV === 'production') await mkdir(output, { recursive: true })
const images = new Map(await Promise.all(files.map(async name =>
  [`/images/${name}`, await imageInfo(name)] as const,
)))

export function responsiveImages(md: MarkdownRenderer) {
  const render = md.renderer.rules.image!
  md.renderer.rules.image = (tokens, index, options, env, self) => {
    const token = tokens[index]
    const image = images.get(token.attrGet('src') ?? '')
    if (image) {
      const { width, height, srcset } = image
      token.attrSet('width', String(width))
      token.attrSet('height', String(height))
      if (srcset) {
        token.attrSet('srcset', srcset)
        token.attrSet('sizes', sizes)
      }
    }
    return render(tokens, index, options, env, self)
  }
}
