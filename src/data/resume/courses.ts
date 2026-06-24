export interface Course {
  title: string;
  number: string;
  link: string;
  university: string;
}

const courses: Course[] = [
  {
    title: 'Google Project Management Professional Certificate',
    number: '',
    link: 'https://www.coursera.org/professional-certificates/google-project-management',
    university: 'Google / Coursera',
  },
  {
    title: 'Fundamentals of AI Agents Using RAG and LangChain',
    number: '',
    link: 'https://www.coursera.org',
    university: 'Coursera',
  },
  {
    title: 'Build and Execute an Organisational AI Strategy',
    number: '',
    link: 'https://www.coursera.org',
    university: 'Coursera',
  },
  {
    title: 'JavaScript (Basic)',
    number: '',
    link: 'https://www.hackerrank.com/skills-verification/javascript_basic',
    university: 'HackerRank',
  },
];

export default courses;
