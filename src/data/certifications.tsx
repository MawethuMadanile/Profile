export type Certification = {
  title: string
  issuer: string
  kind: 'certificate' | 'badge'
  date?: string
  description?: string
  image?: string
}

export const certifications: Certification[] = [
  {
    title: 'IDC Digital Inclusion and Work Readiness',
    issuer: 'WeThinkCode_',
    kind: 'certificate',
    date: '11 November 2026',
    description:
      'Planning, computational thinking, Python, Java, professional communication and CV writing.',
    image: '/certs/wtc-work-readiness.png',
  },
  {
    title: 'GenAI Course for Software Engineers',
    issuer: 'WeThinkCode_',
    kind: 'certificate',
    date: '19 June 2026',
    image: '/certs/wtc-genai.jpg',
  },
  {
    title: 'Frontend Development Course',
    issuer: 'Zaio',
    kind: 'certificate',
    date: '17 May 2023',
    description: 'Desktop CSS: Building VCard part 2',
    image: '/certs/zaio-css.jpg',
  },
  {
    title: 'AWS re/Start',
    issuer: 'AWS',
    kind: 'certificate',
    date: 'Graduated 15 December 2026',
    description: 'Graduate',
    image: '/certs/aws-re-start-graduate.png',
  },
  {
    title: 'Emerging Talent Community',
    issuer: 'AWS Educate',
    kind: 'badge',
    description: 'Member',
    image: '/certs/aws-educate-member.png',
  },
  {
    title: 'Cloud Computing 101',
    issuer: 'AWS Educate',
    kind: 'badge',
    image: '/certs/aws-cloud-101.png',
  },
  {
    title: 'Getting Started with Cloud Ops',
    issuer: 'AWS Educate',
    kind: 'badge',
    image: '/certs/aws-cloud-ops.png',
  },
  {
    title: 'Getting Started with Compute',
    issuer: 'AWS Educate',
    kind: 'badge',
    image: '/certs/aws-compute.png',
  },
  {
    title: 'Getting Started with Databases',
    issuer: 'AWS Educate',
    kind: 'badge',
    image: '/certs/aws-databases.png',
  },
  {
    title: 'Getting Started with Networking',
    issuer: 'AWS Educate',
    kind: 'badge',
    image: '/certs/aws-networking.png',
  },
  {
    title: 'Getting Started with Security',
    issuer: 'AWS Educate',
    kind: 'badge',
    image: '/certs/aws-security.png',
  },
  {
    title: 'Getting Started with Serverless',
    issuer: 'AWS Educate',
    kind: 'badge',
    image: '/certs/aws-serverless.png',
  },
  {
    title: 'Getting Started with Storage',
    issuer: 'AWS Educate',
    kind: 'badge',
    image: '/certs/aws-storage.png',
  },
]