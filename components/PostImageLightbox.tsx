'use client'

import { useEffect, useState, type ReactNode, type MouseEvent } from 'react'
import { XMarkIcon } from '@heroicons/react/20/solid'

const PostImageLightbox = ({ children }: { children: ReactNode }) => {
  const [image, setImage] = useState<{ src: string; alt: string } | null>(null)

  useEffect(() => {
    if (!image) return
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setImage(null)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = 'auto'
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [image])

  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement
    if (target.tagName === 'IMG') {
      const img = target as HTMLImageElement
      setImage({ src: img.currentSrc || img.src, alt: img.alt })
    }
  }

  return (
    <>
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
      <div onClick={handleClick}>{children}</div>
      {image && (
        <div className="fixed inset-0 z-30 px-4 py-12">
          <button
            aria-hidden="true"
            tabIndex={-1}
            className="absolute inset-0 h-full w-full cursor-zoom-out bg-black/80"
            onClick={() => setImage(null)}
          />
          <button
            aria-label="Close image"
            className="absolute right-4 top-4 z-10 rounded-full bg-black/60 p-2"
            onClick={() => setImage(null)}
          >
            <XMarkIcon className="h-6 w-6 text-white" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions */}
          <img
            src={image.src}
            alt={image.alt}
            className="relative mx-auto max-h-full max-w-full cursor-zoom-out rounded-lg object-contain"
            onClick={() => setImage(null)}
          />
        </div>
      )}
    </>
  )
}

export default PostImageLightbox
