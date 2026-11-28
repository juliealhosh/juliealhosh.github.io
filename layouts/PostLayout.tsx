import { ReactNode } from 'react'
import type { Post, Author } from '@/scripts/mdx'
import Link from '@/components/Link'
import PageTitle from '@/components/PageTitle'
import Tag from '@/components/Tag'
import siteMetadata from '@/data/siteMetadata'
import ScrollTopAndComment from '@/components/ScrollTopAndComment'
import PostImageLightbox from '@/components/PostImageLightbox'

const postDateTemplate: Intl.DateTimeFormatOptions = {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
}

interface LayoutProps {
  content: Post
  authorDetails: Author[]
  next?: Post
  prev?: Post
  children: ReactNode
}

const navLink = 'text-gray-900 hover:text-plum dark:text-gray-100 dark:hover:text-plum'

export default function PostLayout({ content, next, prev, children }: LayoutProps) {
  const { title, date, tags } = content

  return (
    <article className="py-12">
      <ScrollTopAndComment />
      <header className="space-y-3 border-b border-gray-200 pb-8 dark:border-gray-800">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          <time dateTime={date}>
            {new Date(date).toLocaleDateString(siteMetadata.locale, postDateTemplate)}
          </time>
        </p>
        <PageTitle>{title}</PageTitle>
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap">
            {tags.map((tag) => (
              <Tag key={tag} text={tag} />
            ))}
          </div>
        )}
      </header>

      <div className="prose max-w-3xl pb-10 pt-8 text-fg dark:prose-invert">
        <PostImageLightbox>{children}</PostImageLightbox>
      </div>

      <footer className="space-y-8 border-t border-gray-200 pt-8 text-sm dark:border-gray-800">
        {(next || prev) && (
          <div className="grid gap-6 sm:grid-cols-2">
            {prev && prev.slug && (
              <div className="space-y-1">
                <p className="text-gray-500 dark:text-gray-400">Previous post</p>
                <Link href={`/blog/${prev.slug}`} className={navLink}>
                  {prev.title}
                </Link>
              </div>
            )}
            {next && next.slug && (
              <div className="space-y-1 sm:col-start-2 sm:text-right">
                <p className="text-gray-500 dark:text-gray-400">Next post</p>
                <Link href={`/blog/${next.slug}`} className={navLink}>
                  {next.title}
                </Link>
              </div>
            )}
          </div>
        )}
        <Link href="/blog" className="inline-block text-plum hover:text-dusty">
          &larr; Back to the blog
        </Link>
      </footer>
    </article>
  )
}
