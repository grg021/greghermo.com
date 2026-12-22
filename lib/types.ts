export interface LooseObject {
    [key: string]: any
}

export interface Post {
    title: string,
    coverImage?: string,
    /** CSS object-position for the homepage card's crop, e.g. 'right' */
    coverPosition?: string,
    date: string,
    excerpt: string,
    slug: string,
    content?: string,
    ogImage?: OgImage,
    author?: Author,
    draft?: boolean,
    /** Decides which topics the post is listed under (lib/topics.json) */
    tags?: string[],
}

interface OgImage {
    url: string;
}

interface Author {
    name: string;
    picture: string;
}

export interface IconProps {
    className?: string;
    fill?: string;
}
