import fs from 'fs'
import { join } from 'path'
import matter from 'gray-matter'
import { LooseObject } from './types'

const postsDirectory = join(process.cwd(), '_posts')

export function getPostSlugs() {
    return fs.readdirSync(postsDirectory)
}

export function getPostBySlug(slug: string, fields: string[] = []) {
    const realSlug: string = slug.replace(/\.md$/, '')
    const fullPath = join(postsDirectory, `${realSlug}.md`)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)

    const items: LooseObject = {};

    // Ensure only the minimal needed data is exposed
    fields.forEach((field: string) => {
        if (field === 'slug') {
            items[field] = realSlug
        }
        if (field === 'content') {
            items[field] = content
        }

        if (typeof data[field] !== 'undefined') {
            items[field] = data[field]
        }
    })

    return items
}

// Posts with `draft: true` in their front matter get a page at their URL but stay out of
// every listing, the feed and the sitemap, so they can be shared for review before publishing.
export function getAllPosts(fields: string[] = [], limit = 0, { includeDrafts = false } = {}) {
    const slugs = getPostSlugs()
    const posts = slugs
        .map((slug) => getPostBySlug(slug, includeDrafts ? fields : [...fields, 'draft']))
        .filter((post) => includeDrafts || !post.draft)
        .map((post) => {
            if (!fields.includes('draft')) delete post.draft
            return post
        })
        // newest first; posts from the same day keep their file name order
        .sort((post1, post2) => (post1.date === post2.date ? 0 : post1.date > post2.date ? -1 : 1))
    return limit ? posts.splice(0, limit) : posts;
}
