import Layout from '../components/layout'
import PageBand from '../components/page-band'

const PLACES = [
  { href: '/posts', label: 'All posts' },
  { href: '/nextset', label: 'Building NextSet' },
  { href: '/about', label: 'About Greg' },
  { href: '/', label: 'Homepage' },
]

export default function NotFound() {
  return (
    <Layout meta={{ title: 'Page not found | Greg Hermo', noindex: true }}>
      <PageBand title="Page not found">
        <p>That one landed out: there’s no page at this address. It may have moved, or the link has a typo. Try one of these:</p>
        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
          {PLACES.map(({ href, label }) => (
            <li key={href}>
              <a className="link" href={href}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </PageBand>
    </Layout>
  )
}
