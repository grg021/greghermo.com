import Image from 'next/image'
import { format, parseISO } from 'date-fns'
import { TopicLink, topicPath } from '../lib/topics'

type Props = {
  title: string
  coverImage?: string
  coverPosition?: string
  date: string
  minutes: number
  topics: TopicLink[]
}

export default function PostHeader({ title, coverImage, coverPosition, date, minutes, topics }: Props) {
  return (
    <>
      <div className="wrap page-top pb-8 md:pb-12">
        <h1 className="display max-w-[24ch] text-balance text-[clamp(2.125rem,4.5vw,3.5rem)] text-ink">{title}</h1>
        <p className="mt-4 flex flex-wrap items-center gap-x-6 text-[0.9375rem] text-muted">
          <time dateTime={date} className="tabular">
            {format(parseISO(date), 'MMMM d, yyyy')}
          </time>
          <span>{minutes} min read</span>
          {topics.map((topic) => (
            <a key={topic.slug} href={topicPath(topic.slug)} className="topic-link">
              {topic.name}
            </a>
          ))}
        </p>
      </div>
      {coverImage && (
        <div className="wrap">
          <div className="post-sheet bg-sheet pt-6 sm:rounded-t-[20px] sm:pt-10 md:pt-12">
            <div className="relative mx-auto aspect-[620/340] max-w-3xl overflow-hidden rounded-[8px]">
              <Image
                src={coverImage}
                alt=""
                fill
                priority
                sizes="(min-width: 768px) 48rem, 100vw"
                className="object-cover"
                style={{ objectPosition: coverPosition }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
