import fs from 'fs'
import { join } from 'path'
import { getImageProps } from 'next/image'
import MarkdownIt from 'markdown-it'
import { imageSize } from 'image-size'

export interface Heading {
  id: string
  text: string
}

const md = new MarkdownIt()

const slugify = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f'’]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '') || 'section'

/** The size of an image in /public, so the browser can hold its place before it loads. */
function localImageSize(src: string) {
  if (!src.startsWith('/')) return null
  try {
    const file = join(process.cwd(), 'public', decodeURIComponent(src))
    const { width, height, orientation } = imageSize(fs.readFileSync(file))
    // Photos with an EXIF orientation of 5 or more are stored on their side
    return orientation >= 5 ? { width: height, height: width } : { width, height }
  } catch {
    return null
  }
}

/** The text column in pixels: 62ch at its widest (components/post-body.tsx). */
const COLUMN = 660

/** Smaller copies of a photo, so a phone doesn't download the full-size file. */
function responsiveSources(src: string, width: number, height: number) {
  // Never shown wider than the picture itself, so small screenshots stay their own size
  const sizes = `(min-width: 768px) ${Math.min(width, COLUMN)}px, min(${width}px, 100vw)`
  const { props } = getImageProps({ src, alt: '', width, height, sizes })
  return { src: props.src, srcset: props.srcSet, sizes }
}

/** Renders a post at build time and returns its h2 headings for the contents list. */
export function renderPost(content: string): { html: string; headings: Heading[] } {
  const tokens = md.parse(content, {})
  const headings: Heading[] = []
  const used = new Set<string>()

  // The page's h1 is the title, so a post that starts lower than ## is moved up to it
  const levels = tokens.filter((t) => t.type === 'heading_open').map((t) => Number(t.tag[1]))
  const lift = Math.max(Math.min(...levels, 6) - 2, 0)

  tokens.forEach((token, i) => {
    if (lift && /^heading_(open|close)$/.test(token.type)) token.tag = `h${Number(token.tag[1]) - lift}`
    if (token.type === 'heading_open') {
      const text = (tokens[i + 1].children ?? [])
        .filter((t) => t.type === 'text' || t.type === 'code_inline')
        .map((t) => t.content)
        .join('')
      const base = slugify(text)
      let id = base
      for (let n = 2; used.has(id); n++) id = `${base}-${n}`
      used.add(id)
      token.attrSet('id', id)
      if (token.tag === 'h2') headings.push({ id, text })
    }

    for (const child of token.children ?? []) {
      if (child.type !== 'image') continue
      child.attrSet('loading', 'lazy')
      child.attrSet('decoding', 'async')
      const src = String(child.attrGet('src') ?? '')
      const size = localImageSize(src)
      if (size) {
        child.attrSet('width', String(size.width))
        child.attrSet('height', String(size.height))
        for (const [name, value] of Object.entries(responsiveSources(src, size.width, size.height))) {
          child.attrSet(name, value)
        }
      }
    }
  })

  // Wide code scrolls sideways, so the keyboard has to be able to reach it
  const html = md.renderer.render(tokens, md.options, {}).replace(/<pre>/g, '<pre tabindex="0">')

  return { html, headings }
}

export function readingMinutes(content: string) {
  return Math.max(1, Math.round(content.split(/\s+/).filter(Boolean).length / 220))
}
