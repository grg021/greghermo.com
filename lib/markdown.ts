import fs from 'fs'
import { join } from 'path'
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

/** Renders a post at build time and returns its h2 headings for the contents list. */
export function renderPost(content: string): { html: string; headings: Heading[] } {
  const tokens = md.parse(content, {})
  const headings: Heading[] = []
  const used = new Set<string>()

  tokens.forEach((token, i) => {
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
      const size = localImageSize(String(child.attrGet('src') ?? ''))
      if (size) {
        child.attrSet('width', String(size.width))
        child.attrSet('height', String(size.height))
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
