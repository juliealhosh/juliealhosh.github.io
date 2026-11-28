import Image from 'next/image'
import Link from '@/components/Link'
import SkillBadges from '@/components/SkillBadges'
import siteMetadata from '@/data/siteMetadata'
import projectsData from '@/data/projectsData'

const publications = projectsData.filter((p) => p.type === 'paper')

const links = [
  { label: 'CV (PDF)', href: '/static/CV.pdf' },
  { label: 'Google Scholar', href: siteMetadata.googlescholar },
  { label: 'LinkedIn', href: siteMetadata.linkedin },
]

const inlineLink =
  'text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900 dark:text-gray-100 dark:decoration-gray-600 dark:hover:decoration-gray-100'

export default function Home() {
  return (
    <div className="space-y-14 py-12">
      <section className="flex flex-col-reverse gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-xl space-y-5">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-gray-900 dark:text-gray-50">
              {siteMetadata.author}
            </h1>
            <p className="mt-1 text-gray-600 dark:text-gray-400">
              {siteMetadata.occupation},{' '}
              <a href={siteMetadata.companyLink} className={inlineLink}>
                {siteMetadata.company}
              </a>
            </p>
          </div>
          <div className="space-y-4 leading-relaxed text-gray-700 dark:text-gray-300">
            <p>
              I work on machine learning for robots, mostly reinforcement learning. At Vention, I
              build behaviour cloning and RL models for bin picking and robotic arm manipulation in
              industrial automation.
            </p>
            <p>
              I did my MSc in Computer Science at McGill University with Prof. David Meger in the
              Mobile Robotics Lab. My research there covered continuous-time distributional RL and
              learning-based sampling for robots in aquatic environments.
            </p>
            <p>I like work that connects theory with robots running in the real world.</p>
          </div>
          <ul className="flex flex-wrap items-baseline gap-x-5 gap-y-2 text-sm">
            {links.map((link) => (
              <li key={link.label} className={link.label.startsWith('CV') ? 'text-base' : ''}>
                <Link href={link.href} className={inlineLink}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Image
          src={siteMetadata.image}
          alt={siteMetadata.author}
          width={160}
          height={160}
          priority
          className="h-28 w-28 shrink-0 rounded-full object-cover sm:h-40 sm:w-40"
        />
      </section>

      <section>
        <h2 className="mb-6 text-lg font-semibold text-gray-900 dark:text-gray-50">Publications</h2>
        <ul className="space-y-6">
          {publications.map((pub) => (
            <li key={pub.title}>
              <a href={pub.href} className="group block">
                <p className="font-medium leading-snug text-gray-900 group-hover:underline group-hover:underline-offset-4 dark:text-gray-100">
                  {pub.title}
                </p>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{pub.venue}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-5 text-lg font-semibold text-gray-900 dark:text-gray-50">Tools</h2>
        <SkillBadges />
      </section>
    </div>
  )
}
