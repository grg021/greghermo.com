export const GITHUB_REPO = 'grg021/greghermo.com'
export const SITE_URL = 'https://greghermo.com'
export const SITE_NAME = 'Reflections by Greg Hermo'
export const AUTHOR_NAME = 'Greg Hermo'
export const SITE_DESCRIPTION =
    'Greg Hermo is a Senior Software Engineer at ContactOut writing about software engineering, career growth, and developer tooling.'
export const LINKS = {
    email: 'greg.hermo@gmail.com',
    github: 'https://github.com/grg021',
    linkedin: 'https://www.linkedin.com/in/greghermo/',
    twitter: 'https://twitter.com/greghermo',
}
export const PORTRAIT_URL = `${SITE_URL}/assets/img/greghermo-portrait-1300.jpg`
/** 1200x630, for link previews of pages without a picture of their own */
export const HOME_OG_IMAGE_URL = `${SITE_URL}/assets/img/greghermo-share.jpg`
export const SOCIAL_LINKS = [
    'https://twitter.com/greghermo',
    'https://github.com/grg021',
    'https://www.linkedin.com/in/greghermo/',
]

/** Search results cut titles at around 60 characters, so the name is only added where it fits. */
export function pageTitle(title: string) {
    const withName = `${title} | ${AUTHOR_NAME}`
    return withName.length <= 60 ? withName : title
}

export function absoluteUrl(path: string) {
    if (/^https?:\/\//.test(path)) return path
    return `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`
}
