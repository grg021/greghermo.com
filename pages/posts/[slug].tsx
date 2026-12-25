import PostBody from '../../components/post-body'
import PostHeader from '../../components/post-header'
import PostConnections from '../../components/post-connections'
import Layout from '../../components/layout'
import { getPostBySlug, getAllPosts } from '../../lib/api'
import { Heading, readingMinutes, renderPost } from '../../lib/markdown'
import { PostConnections as Connections, getConnections } from '../../lib/posts'
import { blogPostingSchema, breadcrumbSchema } from '../../lib/schema'
import { pageTitle } from '../../lib/constants'
import { TopicLink, topicPath, topicsFor } from '../../lib/topics'
import { Post as PostObj } from '../../lib/types'

interface Props {
  post: PostObj
  html: string
  headings: Heading[]
  minutes: number
  topics: TopicLink[]
  /** The cover, unless the post already shows it in its text */
  cover: string | null
  connections: Connections
}

export default function Post({ post, html, headings, minutes, topics, cover, connections }: Props) {
  return (
    <Layout
      meta={{
        title: pageTitle(post.title),
        shareTitle: post.title,
        description: post.excerpt,
        path: `/posts/${post.slug}`,
        image: post.ogImage?.url || post.coverImage,
        type: 'article',
        publishedTime: post.date,
        modifiedTime: post.updated,
        jsonLd: [
          blogPostingSchema(post),
          breadcrumbSchema([
            ['Writing', '/posts'],
            ...topics.slice(0, 1).map((t): [string, string] => [t.name, topicPath(t.slug)]),
            [post.title, `/posts/${post.slug}`],
          ]),
        ],
        noindex: post.draft,
      }}
    >
      <article>
        <PostHeader
          title={post.title}
          coverImage={cover ?? undefined}
          coverPosition={post.coverPosition}
          date={post.date}
          minutes={minutes}
          topics={topics}
        />
        <PostBody html={html} headings={headings} hasCover={cover !== null} />
      </article>
      <PostConnections {...connections} />
    </Layout>
  )
}

export function getStaticProps({ params }: { params: { slug: string } }) {
  const { content = '', ...post } = getPostBySlug(params.slug, [
    'title',
    'date',
    'updated',
    'slug',
    'author',
    'content',
    'excerpt',
    'ogImage',
    'coverImage',
    'coverPosition',
    'draft',
    'tags',
  ]) as PostObj

  const props: Props = {
    post,
    ...renderPost(content),
    minutes: readingMinutes(content),
    topics: topicsFor(post.tags).map(({ slug, name }) => ({ slug, name })),
    cover: post.coverImage && !content.includes(post.coverImage) ? post.coverImage : null,
    connections: getConnections(params.slug),
  }
  return { props }
}

export function getStaticPaths() {
  const posts = getAllPosts(['slug'], 0, { includeDrafts: true })

  return {
    paths: posts.map((post) => {
      return {
        params: {
          slug: post.slug as string,
        },
      }
    }),
    fallback: false,
  }
}
