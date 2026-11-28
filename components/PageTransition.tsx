'use client'

import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'

const PageTransition = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname()

  return (
    <div key={pathname} className="animate-fade-in">
      {children}
    </div>
  )
}

export default PageTransition
