import Link from '@/components/Link'
import { slug } from 'github-slugger'
import tagData from 'app/tag-data.json'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({ title: 'Tags', description: 'Things I blog about' })

export default async function Page() {
  const tagCounts = tagData as Record<string, number>
  const sortedTags = Object.keys(tagCounts).sort((a, b) => tagCounts[b] - tagCounts[a])

  return (
    <div className="space-y-8 py-12">
      <h1 className="text-3xl font-semibold tracking-tight text-gray-900 dark:text-gray-50">
        Tags
      </h1>
      {sortedTags.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-400">No tags yet.</p>
      ) : (
        <ul className="flex flex-wrap gap-x-6 gap-y-3">
          {sortedTags.map((t) => (
            <li key={t}>
              <Link
                href={`/tags/${slug(t)}`}
                className="text-dusty hover:text-plum dark:hover:text-plum"
                aria-label={`View posts tagged ${t}`}
              >
                #{slug(t)}{' '}
                <span className="text-sm text-gray-400 dark:text-gray-500">{tagCounts[t]}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
