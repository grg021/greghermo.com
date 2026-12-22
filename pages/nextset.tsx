import { SITE_NAME } from '../lib/constants'
import Layout from '../components/layout'
import PostList from '../components/post-list'
import Rally from '../components/nextset/rally'
import { Journey, getJourney } from '../lib/journey'

export default function NextSetPage({ stops, end, posts }: Journey) {
  return (
    <Layout
      meta={{
        title: `Building NextSet: the journey so far | ${SITE_NAME}`,
        description:
          'A timeline of building NextSet, my workout app: how it started, what went wrong, what I learned, and every post about it.',
        path: '/nextset',
      }}
    >
      <Rally stops={stops} end={end} />
      <div className="wrap py-16 md:py-24">
        <h2 className="display mb-8 text-[clamp(2rem,4vw,3rem)] text-ink md:mb-10">
          All the posts
        </h2>
        <div className="post-sheet bg-sheet py-2 text-ink sm:rounded-[20px]">
          <PostList posts={posts} currentTopic="nextset" />
        </div>
      </div>
    </Layout>
  )
}

export function getStaticProps() {
  return { props: getJourney() }
}
