'use client'

import { usePathname } from 'next/navigation'
import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'
import Link from './Link'
import MobileNav from './MobileNav'
import ThemeSwitch from './ThemeSwitch'
import SearchButton from './SearchButton'
import { isLinkActive } from '@/scripts/utils'

const Header = () => {
  const pathname = usePathname()

  return (
    <header className="flex items-center justify-between py-10">
      <div>
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-gray-900 hover:text-gray-600 dark:text-gray-100 dark:hover:text-gray-300 sm:text-xl"
        >
          {siteMetadata.headerTitle}
        </Link>
      </div>
      <div className="flex items-center leading-5 space-x-4 sm:space-x-6">
        {headerNavLinks.map((link) => (
          <Link
            key={link.title}
            href={link.href}
            aria-current={isLinkActive(pathname, link.href) ? 'page' : undefined}
            className={`hidden sm:block font-medium font-semibold ${
              isLinkActive(pathname, link.href)
                ? 'text-violet-400 dark:text-violet-200'
                : 'text-gray-900 dark:text-gray-200'
            } hover:text-violet-400 dark:hover:text-violet-200`}
          >
            {link.title}
          </Link>
        ))}
        <ThemeSwitch />
        <SearchButton />
        <MobileNav />
      </div>
    </header>
  )
}

export default Header
