import { personSchema, blogSchema, websiteSchema } from '../lib/schema'
import Layout from '../components/layout'
import Hero from '../components/home/Hero'
import NextSet from '../components/home/NextSet'
import Work from '../components/home/Work'
import Journey from '../components/home/Journey'
import Writing from '../components/home/Writing'
import { getAllPosts } from '../lib/api'
import { Journey as NextSetJourney, getJourney } from '../lib/journey'
import { Post } from '../lib/types'

interface Props {
  allPosts: Post[]
  nextset: Pick<NextSetJourney, 'stops' | 'end'>
}

export default function Index({ allPosts, nextset }: Props) {
  return (
    <Layout
      meta={{
        title: 'Greg Hermo: software engineer in Laguna, Philippines',
        description:
          'Greg Hermo builds Laravel and React apps at ContactOut, health information systems with Ateneo, and runs Bo’s Coffee Calamba with his wife.',
        path: '/',
        type: 'profile',
        jsonLd: [websiteSchema, personSchema, blogSchema],
      }}
    >
      <Hero />
      <NextSet {...nextset} />
      <Work />
      <Journey />
      <Writing posts={allPosts} />
    </Layout>
  )
}

export function getStaticProps() {
  const allPosts = getAllPosts(['title', 'date', 'slug', 'excerpt', 'coverImage', 'coverPosition'], 2)
  // More stops than this and the marks run together on a phone
  const { stops, end } = getJourney(14)

  return {
    props: { allPosts, nextset: { stops, end } },
  }
}
