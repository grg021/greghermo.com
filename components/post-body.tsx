import cn from 'classnames'
import { Heading } from '../lib/markdown'
import { ContentsDisclosure, ContentsRail } from './post-contents'

interface Props {
  html: string
  headings: Heading[]
  /** A cover sits on top of the same white sheet, so only a post without one needs the top corners */
  hasCover: boolean
}

/* Fewer sections than this and a contents list is longer than it is useful. */
const MIN_HEADINGS = 3

export default function PostBody({ html, headings, hasCover }: Props) {
  const showContents = headings.length >= MIN_HEADINGS
  return (
    <div className="wrap">
      <div
        className={cn('post-sheet bg-sheet pb-16 text-ink sm:rounded-b-[20px] md:pb-24', {
          'pt-8 md:pt-12': hasCover,
          'pt-10 sm:rounded-t-[20px] md:pt-16': !hasCover,
        })}
      >
        {showContents && <ContentsDisclosure headings={headings} />}
        <div className="xl:[display:grid] xl:grid-cols-[minmax(0,1fr)_minmax(0,var(--container-measure))_minmax(0,1fr)] xl:text-lg">
          <div>{showContents && <ContentsRail headings={headings} />}</div>
          <div
            className="post-prose prose prose-lg mx-auto w-full max-w-measure text-ink prose-headings:text-balance prose-headings:font-display prose-headings:font-medium prose-headings:text-ink prose-a:text-accent prose-a:decoration-2 prose-strong:text-ink prose-code:font-normal prose-code:text-ink prose-code:before:content-none prose-code:after:content-none prose-pre:rounded-[8px] prose-pre:bg-night prose-pre:text-night-ink [&_pre_code]:text-night-ink prose-li:marker:text-accent prose-img:mx-auto prose-img:max-h-[70vh] prose-img:w-auto"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
      </div>
    </div>
  )
}
