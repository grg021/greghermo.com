import { AUTHOR_NAME, HOME_OG_IMAGE_URL, PORTRAIT_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL, SOCIAL_LINKS, absoluteUrl } from './constants'
import { Post } from './types'

export const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: AUTHOR_NAME,
    url: SITE_URL,
    image: PORTRAIT_URL,
    jobTitle: 'Senior Software Engineer',
    worksFor: { '@type': 'Organization', name: 'ContactOut' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of the Philippines Los Baños' },
    sameAs: SOCIAL_LINKS,
}

/** Tells Google what to call the site above its results. */
export const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: AUTHOR_NAME,
    alternateName: SITE_NAME,
    url: `${SITE_URL}/`,
    publisher: { '@id': `${SITE_URL}/#person` },
}

export const profileSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${SITE_URL}/about`,
    mainEntity: personSchema,
}

/** The path to a page, from the top of the site down: [name, path] for each step. */
export function breadcrumbSchema(steps: [name: string, path: string][]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: steps.map(([name, path], i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name,
            item: absoluteUrl(path),
        })),
    }
}

export const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${SITE_URL}/posts#blog`,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: `${SITE_URL}/posts`,
    author: { '@id': `${SITE_URL}/#person` },
}

export function blogPostingSchema(post: Post) {
    const url = `${SITE_URL}/posts/${post.slug}`
    return {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt,
        datePublished: post.date,
        dateModified: post.updated ?? post.date,
        url,
        mainEntityOfPage: url,
        image: absoluteUrl(post.ogImage?.url || post.coverImage || HOME_OG_IMAGE_URL),
        author: { '@type': 'Person', '@id': `${SITE_URL}/#person`, name: AUTHOR_NAME, url: SITE_URL },
        keywords: post.tags,
        isPartOf: { '@id': `${SITE_URL}/posts#blog` },
    }
}
