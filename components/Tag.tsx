import Link from 'next/link'
import { slug } from 'github-slugger'
interface Props {
  text: string
}

const Tag = ({ text }: Props) => {
  return (
    <Link
      href={`/tags/${slug(text)}`}
      className="mr-3 text-sm text-dusty hover:text-plum dark:hover:text-plum"
    >
      #{text.split(' ').join('-').toLowerCase()}
    </Link>
  )
}

export default Tag
