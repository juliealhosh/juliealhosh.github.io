import Image from './Image'

interface CardProps {
  title: string
  description: string
  imgSrc?: string
  href?: string
  venue?: string
}

const Card = ({ title, description, imgSrc, href, venue }: CardProps) => {
  const content = (
    <div className="flex flex-col gap-4 py-6 sm:flex-row sm:gap-6">
      {imgSrc && (
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded border border-gray-200 bg-gray-100 dark:border-gray-800 dark:bg-gray-900 sm:w-40">
          <Image
            alt=""
            src={imgSrc}
            fill
            sizes="(min-width: 640px) 160px, 100vw"
            className="object-cover"
          />
        </div>
      )}
      <div className="min-w-0 space-y-1.5">
        <h3 className="font-medium leading-snug text-gray-900 group-hover:underline group-hover:underline-offset-4 dark:text-gray-100">
          {title}
        </h3>
        {venue && <p className="text-sm text-gray-500 dark:text-gray-400">{venue}</p>}
        <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">{description}</p>
      </div>
    </div>
  )

  return href ? (
    <a href={href} className="group block">
      {content}
    </a>
  ) : (
    content
  )
}

export default Card
