import Image from 'next/image'
import siteMetadata from '@/data/siteMetadata'
import projectsData from '@/data/projectsData'
import ScrollReveal from '@/components/ScrollReveal'

const publications = projectsData.filter((p) => p.type === 'paper')

export default function Home() {
  return (
    <>
      <div className="banner flex flex-1 flex-row flex-wrap justify-between px-6 py-10 dark:text-gray-50 lg:px-10">
        <div className="flex flex-col justify-center">
          <Image
            src={siteMetadata.image}
            alt="avatar"
            width={200}
            height={200}
            className="rounded-full"
          />
          <h1 className="text-5xl text-gray-900 font-bold dark:text-gray-50 lg:text-4xl mt-6">
            {siteMetadata.author}
          </h1>
          <p className="my-2 text-gray-900 lg:my-4 lg:text-3xl dark:text-gray-50">
            {siteMetadata.occupation} at {siteMetadata.company}
          </p>
          <p className="max-w-md text-gray-900 dark:text-gray-50">
            I work on reinforcement learning (RL), continuous-time distributional RL, and robotics.
            Currently working on behaviour cloning (BC) and RL models for robotic manipulation. I did my MSc at McGill at
            the Mobile Robotics Lab.
          </p>
        </div>
      </div>

      <div className="px-6 py-10 lg:px-10">
        <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-gray-50">Publications</h2>
        <ul className="space-y-4">
          {publications.map((pub, index) => (
            <li key={pub.title}>
              <ScrollReveal delay={index * 50}>
                <a href={pub.href} className="group block">
                  <p className="font-medium text-gray-900 group-hover:text-violet-400 dark:text-gray-50 dark:group-hover:text-violet-200">
                    {pub.title}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{pub.venue}</p>
                </a>
              </ScrollReveal>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
