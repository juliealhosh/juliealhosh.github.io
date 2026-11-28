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
          className="text-lg font-semibold tracking-tight text-gray-900 hover:text-plum dark:text-gray-100 dark:hover:text-plum sm:text-xl"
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
              isLinkActive(pathname, link.href) ? 'text-plum' : 'text-gray-900 dark:text-gray-200'
            } hover:text-plum dark:hover:text-plum`}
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
