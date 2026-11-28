'use client'

import { usePathname } from 'next/navigation'
import { slug } from 'github-slugger'
import { formatDate } from '@/scripts/utils'
import type { Post } from '@/scripts/mdx'
import Link from '@/components/Link'
import Tag from '@/components/Tag'
import siteMetadata from '@/data/siteMetadata'
import tagData from 'app/tag-data.json'

interface PaginationProps {
  totalPages: number
  currentPage: number
}
interface ListLayoutProps {
  posts: Post[]
  title: string
  initialDisplayPosts?: Post[]
  pagination?: PaginationProps
}

const pageHref = (page: number) => (page === 1 ? '/blog' : `/blog/page/${page}`)

function Pagination({ totalPages, currentPage }: PaginationProps) {
  const hasPrev = currentPage > 1
  const hasNext = currentPage < totalPages

  return (
    <nav className="flex justify-between pt-8 text-sm text-gray-600 dark:text-gray-400">
      {hasPrev ? (
        <Link href={pageHref(currentPage - 1)} rel="prev" className="text-plum">
          &larr; Newer
        </Link>
      ) : (
        <span />
      )}
      <span>
        Page {currentPage} of {totalPages}
      </span>
      {hasNext ? (
        <Link href={pageHref(currentPage + 1)} rel="next" className="text-plum">
          Older &rarr;
        </Link>
      ) : (
        <span />
      )}
    </nav>
  )
}

export default function ListLayoutWithTags({
  posts,
  title,
  initialDisplayPosts = [],
  pagination,
}: ListLayoutProps) {
  const pathname = usePathname()
  const tagCounts = tagData as Record<string, number>
  const sortedTags = Object.keys(tagCounts).sort((a, b) => tagCounts[b] - tagCounts[a])
  const displayPosts = initialDisplayPosts.length > 0 ? initialDisplayPosts : posts
  const currentTag = pathname.split('/tags/')[1]
  const onBlog = !currentTag

  const filterClass = (active: boolean) =>
    active
      ? 'text-plum underline decoration-dusty/50 underline-offset-4'
      : 'text-gray-600 hover:text-plum dark:text-gray-400 dark:hover:text-plum'

  return (
    <div className="space-y-10 py-12">
      <div className="space-y-5">
        <h1 className="text-3xl font-semibold tracking-tight text-gray-900 dark:text-gray-50">
          {title}
        </h1>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <li>
            <Link
              href="/blog"
              className={filterClass(onBlog)}
              aria-current={onBlog ? 'page' : undefined}
            >
              All posts
            </Link>
          </li>
          {sortedTags.map((t) => {
            const isActive = currentTag === slug(t)
            return (
              <li key={t}>
                <Link
                  href={`/tags/${slug(t)}`}
                  className={filterClass(isActive)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {t} <span className="text-gray-400 dark:text-gray-500">{tagCounts[t]}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>

      <ul className="divide-y divide-gray-200 dark:divide-gray-800">
        {displayPosts.map((post) => {
          const { slug, title, date, tags, summary } = post
          return (
            <li key={slug} className="py-6">
              <article className="space-y-2">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  <time dateTime={date}>{formatDate(date, siteMetadata.locale)}</time>
                </p>
                <h2 className="text-xl font-medium leading-snug">
                  <Link
                    href={`/blog/${slug}`}
                    className="text-gray-900 hover:text-plum dark:text-gray-100 dark:hover:text-plum"
                  >
                    {title}
                  </Link>
                </h2>
                {summary && (
                  <p className="max-w-2xl leading-relaxed text-gray-600 dark:text-gray-400">
                    {summary}
                  </p>
                )}
                {tags && tags.length > 0 && (
                  <div className="flex flex-wrap pt-1">
                    {tags.map((tag) => (
                      <Tag key={tag} text={tag} />
                    ))}
                  </div>
                )}
              </article>
            </li>
          )
        })}
      </ul>

      {pagination && pagination.totalPages > 1 && (
        <Pagination currentPage={pagination.currentPage} totalPages={pagination.totalPages} />
      )}
    </div>
  )
}
