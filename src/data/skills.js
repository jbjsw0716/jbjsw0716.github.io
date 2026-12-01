import { techCategories } from './techStack'

const catalogSkills = techCategories.flatMap(({ items, groups }) =>
  items ?? groups.flatMap(({ items: groupItems }) => groupItems),
)

export const skills = [
  'Java',
  'Spring Boot',
  'Spring Framework',
  'MyBatis',
  'Oracle',
  'React',
  'JavaScript',
  'Git',
].map((name) => catalogSkills.find((skill) => skill.name === name))
