export type SkillGroup = {
  category: string
  items: string[]
}

export const skills: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'C', 'SQL'],
  },
  {
    category: 'Cloud & Infrastructure',
    items: [
      'AWS',
      'EC2',
      'S3',
      'IAM',
      'CloudWatch',
      'DynamoDB',
      'SNS',
      'CloudFormation',
      'Cloud Computing',
      'Cloud Infrastructure',
      'Cloud Application Concepts',
      'Networking',
    ],
  },
  {
    category: 'AI & Machine Learning',
    items: [
      'Generative AI',
      'Prompt Engineering',
      'AI Model Integration (OpenAI, Hugging Face)',
      'Speech Recognition',
      'NLP',
      'ML Inference',
      'Audio DSP',
      'AI-Assisted Debugging',
      'Copilot AI Code Generation',
    ],
  },
  {
    category: 'Backend & APIs',
    items: [
      'FastAPI',
      'Flask',
      'REST APIs',
      'API Development',
      'Back-End Web Development',
      'CRUD Operations',
      'Databases',
    ],
  },
  {
    category: 'DevOps & Tools',
    items: [
      'Docker',
      'GitHub Actions',
      'CI/CD',
      'Git',
      'GitHub',
      'GitLab',
      'Linux',
    ],
  },
  {
    category: 'Web Development',
    items: [
      'Full-Stack Development',
      'Front-End Development',
      'React',
      'Tailwind CSS',
      'HTML5',
      'CSS',
      'DOM Manipulation',
      'Local Storage',
      'Responsive Web Design',
      'User Interface Design',
      'Adobe Photoshop',
    ],
  },
  {
    category: 'Engineering & Systems',
    items: [
      'Object-Oriented Programming',
      'Software Testing',
      'Debugging',
      'Code Refactoring',
      'Code Organization',
      'Technical Documentation',
      'Agile Development',
      'Architecture',
      'Operating Systems',
      'Hardware Architecture',
      'Computer Engineering',
    ],
  },
  {
    category: 'Leadership & Teamwork',
    items: [
      'Leadership',
      'Team Building',
      'Project Management',
      'Field Supervision',
      'Problem Solving',
    ],
  },
  {
    category: 'Electrical & Electronics',
    items: [
      'Electronics',
      'Electrical Engineering',
      'Electromechanics',
      'Electrical Troubleshooting',
      'Electrical Wiring',
      'Electrical Equipment',
      'Electrical Safety',
      'Soldering',
      'Maintenance and Repair',
      'Consumer Electronics',
    ],
  },
]