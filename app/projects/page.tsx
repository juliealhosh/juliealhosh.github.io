import projectsData from '@/data/projectsData'
import Card from '@/components/Card'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({ title: 'Projects' })

const papers = projectsData.filter((p) => p.type === 'paper')
const projects = projectsData.filter((p) => p.type !== 'paper')

const Section = ({ title, items }: { title: string; items: typeof projectsData }) => (
  <section>
    <h2 className="mb-2 text-lg font-semibold text-gray-900 dark:text-gray-50">{title}</h2>
    <ul className="divide-y divide-gray-200 dark:divide-gray-800">
      {items.map((d) => (
        <li key={d.title}>
          <Card {...d} />
        </li>
      ))}
    </ul>
  </section>
)

export default function Projects() {
  return (
    <div className="space-y-14 py-12">
      <div className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight text-gray-900 dark:text-gray-50">
          Projects
        </h1>
        <p className="max-w-xl text-gray-600 dark:text-gray-400">
          Papers, course projects and reports, from reinforcement learning and robotics to some
          older work in mathematics.
        </p>
      </div>
      <Section title="Papers" items={papers} />
      <Section title="Other projects" items={projects} />
    </div>
  )
}
