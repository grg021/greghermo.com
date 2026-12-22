import { blogSchema } from '../../lib/schema'
import { SITE_NAME } from '../../lib/constants'
import Layout from '../../components/layout'
import PageBand from '../../components/page-band'
import PostList from '../../components/post-list'
import TopicNav from '../../components/topic-nav'
import { PostSummary, getPostSummaries } from '../../lib/posts'

interface Props {
  posts: PostSummary[]
}

export default function Posts({ posts }: Props) {
  return (
    <Layout
      meta={{
        title: `Writing | ${SITE_NAME}`,
        description: 'Articles by Greg Hermo on building NextSet, software engineering, career growth, back recovery, faith and family.',
        path: '/posts',
        jsonLd: blogSchema,
      }}
    >
      <PageBand title="Writing">
        <p>Notes on building, learning and growing as a software developer.</p>
      </PageBand>
      <TopicNav />
      <div className="wrap">
        <div className="post-sheet bg-sheet pb-10 text-ink sm:rounded-[20px] md:pb-14">
          {posts.length === 0 ? (
            <p className="py-16 text-lg text-muted">Nothing posted yet. The first one is on its way.</p>
          ) : (
            <PostList posts={posts} />
          )}
        </div>
      </div>
    </Layout>
  )
}

export function getStaticProps() {
  return { props: { posts: getPostSummaries() } }
}
