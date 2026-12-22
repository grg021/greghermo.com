import { SITE_NAME } from '../../../lib/constants'
import Layout from '../../../components/layout'
import PageBand from '../../../components/page-band'
import PostList from '../../../components/post-list'
import TopicNav from '../../../components/topic-nav'
import { PostSummary, getPostSummaries } from '../../../lib/posts'
import { TOPICS, Topic, topicPath } from '../../../lib/topics'

interface Props {
  topic: Topic
  posts: PostSummary[]
}

export default function TopicPage({ topic, posts }: Props) {
  const first = posts[posts.length - 1]
  return (
    <Layout
      meta={{
        title: `${topic.name} | ${SITE_NAME}`,
        description: topic.description,
        path: topicPath(topic.slug),
        noindex: posts.length === 0,
      }}
    >
      <PageBand title={topic.name}>
        <p>{topic.description}</p>
        {topic.journal && posts.length > 1 && (
          <p className="mt-4">
            <a className="link" href={`/posts/${first.slug}`}>
              Start from the first post
            </a>
          </p>
        )}
      </PageBand>
      <TopicNav current={topic.slug} />
      <div className="wrap">
        <div className="post-sheet bg-sheet pb-10 text-ink sm:rounded-[20px] md:pb-14">
          {posts.length === 0 ? (
            <p className="py-16 text-lg text-muted">Nothing posted here yet. The first one is on its way.</p>
          ) : (
            <PostList posts={posts} currentTopic={topic.slug} />
          )}
        </div>
      </div>
    </Layout>
  )
}

export function getStaticProps({ params }: { params: { topic: string } }) {
  const topic = TOPICS.find((t) => t.slug === params.topic)
  return { props: { topic, posts: getPostSummaries(topic.slug) } }
}

export function getStaticPaths() {
  return {
    paths: TOPICS.map((t) => ({ params: { topic: t.slug } })),
    fallback: false,
  }
}
