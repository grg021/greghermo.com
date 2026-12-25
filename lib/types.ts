export interface LooseObject {
    [key: string]: any
}

export interface Post {
    title: string,
    coverImage?: string,
    /** CSS object-position for the crop on cards and the post page, e.g. 'right' */
    coverPosition?: string,
    date: string,
    /** When the text last changed in a way readers would notice */
    updated?: string,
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
