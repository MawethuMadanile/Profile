export type SkillGroup = {
  category: string
  items: string[]
}

export const skills: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'C'],
  },
  {
    category: 'Cloud & Infrastructure',
    items: ['AWS', 'EC2', 'S3', 'DynamoDB', 'SNS', 'IAM', 'CloudFormation'],
  },
  {
    category: 'DevOps',
    items: ['Docker', 'Git', 'GitHub', 'GitHub Actions', 'CI/CD', 'Linux'],
  },
  {
    category: 'Backend & AI',
    items: [
      'FastAPI',
      'REST APIs',
      'Generative AI',
      'LLMs',
      'Speech recognition',
      'OpenAI API',
      'Hugging Face',
    ],
  },
  {
    category: 'Frontend',
    items: ['React', 'Tailwind CSS', 'HTML', 'CSS'],
  },
]