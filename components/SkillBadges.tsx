import skillsData from '@/data/skillsData'

const SkillBadges = () => {
  return (
    <dl className="grid grid-cols-1 gap-x-6 gap-y-3 text-sm sm:grid-cols-[10rem_1fr]">
      {skillsData.map((group) => (
        <div key={group.label} className="contents">
          <dt className="text-gray-500 dark:text-gray-400">{group.label}</dt>
          <dd className="text-gray-800 dark:text-gray-200">{group.items.join(', ')}</dd>
        </div>
      ))}
    </dl>
  )
}

export default SkillBadges
