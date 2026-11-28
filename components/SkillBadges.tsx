import skillsData from '@/data/skillsData'

const SkillBadges = () => {
  return (
    <div className="flex flex-wrap">
      {skillsData.map((skill) => (
        <span
          key={skill.name}
          className="mb-2 mr-2 rounded-sm px-2 py-1 text-xs font-medium text-gray-50"
          style={{ background: skill.color }}
        >
          {skill.name}
        </span>
      ))}
    </div>
  )
}

export default SkillBadges
