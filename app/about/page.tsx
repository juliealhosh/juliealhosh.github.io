import type { Metadata } from 'next'
import Link from '@/components/Link'

// The About page was merged into the home page. This keeps old /about links working:
// GitHub Pages can't do server redirects, so the page forwards with a meta refresh.
export const metadata: Metadata = {
  title: 'About',
  robots: { index: false, follow: true },
  alternates: { canonical: '/' },
}

export default function Page() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/" />
      <p className="py-12 text-gray-700 dark:text-gray-300">
        This page has moved to the{' '}
        <Link href="/" className="text-plum underline decoration-dusty/40 underline-offset-4">
          home page
        </Link>
        .
      </p>
    </>
  )
}
