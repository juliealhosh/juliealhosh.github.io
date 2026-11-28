'use client'

import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/20/solid'
import Link from './Link'

interface SearchItem {
  title: string
  summary: string
  tags: string[]
  url: string
  type: 'post' | 'project'
}

const matches = (item: SearchItem, query: string) => {
  const q = query.toLowerCase()
  return (
    item.title.toLowerCase().includes(q) ||
    item.summary.toLowerCase().includes(q) ||
    item.tags.some((tag) => tag.toLowerCase().includes(q))
  )
}

const SearchButton = () => {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [items, setItems] = useState<SearchItem[]>([])
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open || items.length > 0) return
    fetch('/static/search.json')
      .then((res) => res.json())
      .then((data: SearchItem[]) => setItems(data))
      .catch(() => setItems([]))
  }, [open, items.length])

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
      inputRef.current?.focus()
    } else {
      document.body.style.overflow = 'auto'
    }
  }, [open])

  const close = () => {
    setOpen(false)
    setQuery('')
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        setQuery('')
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  const results = query.trim() ? items.filter((item) => matches(item, query)) : items
  const postResults = results.filter((item) => item.type === 'post')
  const projectResults = results.filter((item) => item.type === 'project')

  return (
    <>
      <button aria-label="Search" onClick={() => setOpen(true)}>
        <MagnifyingGlassIcon className="h-5 w-5 text-gray-700 hover:text-plum dark:text-gray-300 dark:hover:text-plum" />
      </button>
      {open &&
        createPortal(
          <div className="fixed inset-0 z-20 px-4 pt-24">
            <button
              aria-label="Close search"
              tabIndex={-1}
              className="absolute inset-0 h-full w-full cursor-default bg-black/60 backdrop-blur-sm"
              onClick={close}
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Search"
              className="relative mx-auto w-full max-w-lg overflow-hidden rounded-lg border border-gray-200 bg-white shadow-2xl dark:border-gray-700 dark:bg-gray-900"
            >
              <div className="flex items-center gap-2 border-b border-gray-200 px-4 dark:border-gray-700 py-3">
                <MagnifyingGlassIcon className="h-5 w-5 flex-shrink-0 text-gray-500 dark:text-gray-400" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search posts and projects..."
                  className="w-full border-none bg-transparent text-gray-900 placeholder-gray-400 dark:text-gray-100 dark:placeholder-gray-500 focus:outline-none focus:ring-0"
                />
                <button aria-label="Close search" onClick={close}>
                  <XMarkIcon className="h-5 w-5 flex-shrink-0 text-gray-500 dark:text-gray-400" />
                </button>
              </div>
              <div className="max-h-80 overflow-y-auto p-2">
                {results.length === 0 && (
                  <p className="px-3 py-4 text-sm text-gray-500 dark:text-gray-400">
                    No results found.
                  </p>
                )}
                {postResults.length > 0 && (
                  <>
                    <p className="px-3 pb-1 pt-2 text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
                      Posts
                    </p>
                    {postResults.map((item) => (
                      <Link
                        key={item.url}
                        href={item.url}
                        onClick={close}
                        className="block rounded-md px-3 py-2 hover:bg-dusty/10 dark:hover:bg-dusty/10"
                      >
                        <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                          {item.title}
                        </p>
                        {item.summary && (
                          <p className="truncate text-xs text-gray-500 dark:text-gray-400">
                            {item.summary}
                          </p>
                        )}
                      </Link>
                    ))}
                  </>
                )}
                {projectResults.length > 0 && (
                  <>
                    <p className="px-3 pb-1 pt-2 text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">
                      Projects
                    </p>
                    {projectResults.map((item) => (
                      <a
                        key={item.url}
                        href={item.url}
                        onClick={close}
                        className="block rounded-md px-3 py-2 hover:bg-dusty/10 dark:hover:bg-dusty/10"
                      >
                        <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                          {item.title}
                        </p>
                        {item.summary && (
                          <p className="truncate text-xs text-gray-500 dark:text-gray-400">
                            {item.summary}
                          </p>
                        )}
                      </a>
                    ))}
                  </>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  )
}

export default SearchButton
