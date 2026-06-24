/**
 * Conforms to https://jsonresume.org/schema/
 */
export interface Position {
  name: string;
  position: string;
  url: string;
  startDate: string;
  endDate?: string;
  summary?: string;
  highlights?: string[];
}

const work: Position[] = [
  {
    name: 'iHorizons',
    position: 'Team Lead - Front End @ Ooredoo Qatar',
    url: 'https://ihorizons.com',
    startDate: '2024-08-01',
    summary:
      'Leading front-end engineering for Ooredoo Qatar, one of the largest telecommunications providers in the region.',
    highlights: [
      'Leading front-end development team delivering enterprise-grade web applications for a major telco.',
      'Driving technical direction, code reviews, and engineering best practices across the team.',
    ],
  },
  {
    name: 'Crewlogix Technologies',
    position: 'Technical Team Lead',
    url: 'https://crewlogix.com',
    startDate: '2023-01-01',
    endDate: '2024-08-01',
    summary:
      'Led the engineering team, setting technical direction and ensuring delivery of high-quality software.',
    highlights: [
      'Managed and mentored a team of full-stack engineers across multiple product lines.',
      'Established coding standards, CI/CD pipelines, and review processes that improved delivery speed.',
      'Collaborated with product and design to translate requirements into scalable technical solutions.',
    ],
  },
  {
    name: 'Crewlogix Technologies',
    position: 'Senior Software Engineer',
    url: 'https://crewlogix.com',
    startDate: '2021-08-01',
    endDate: '2023-01-01',
    highlights: [
      'Built and maintained full-stack features using React.js, Node.js, and AWS.',
      'Mentored junior engineers and contributed to architecture decisions.',
    ],
  },
  {
    name: 'Crewlogix Technologies',
    position: 'Software Engineer',
    url: 'https://crewlogix.com',
    startDate: '2019-01-01',
    endDate: '2021-08-01',
    highlights: [
      'Developed and shipped production web applications using JavaScript, React.js, and Node.js.',
      'Integrated Firebase and AWS services into client-facing products.',
    ],
  },
  {
    name: 'Crewlogix Technologies',
    position: 'Associate Software Engineer',
    url: 'https://crewlogix.com',
    startDate: '2018-05-01',
    endDate: '2018-12-01',
    highlights: [
      'Contributed to front-end and back-end development under senior engineering guidance.',
      'Gained hands-on experience with JavaScript, React.js, and Node.js in a production environment.',
    ],
  },
  {
    name: 'Origami Studios',
    position: 'Technical Team Lead | Project Manager | CRM',
    url: 'https://origamistudios.com',
    startDate: '2023-01-01',
    endDate: '2024-08-01',
    summary:
      'Led engineering and project management for CRM and enterprise web solutions for clients in New Jersey.',
    highlights: [
      'Managed end-to-end project delivery from requirements gathering to production deployment.',
      'Led a cross-functional team of engineers and coordinated with US-based clients.',
    ],
  },
  {
    name: 'Origami Studios',
    position: 'Senior Software Engineer | Project Manager | CRM',
    url: 'https://origamistudios.com',
    startDate: '2018-03-01',
    endDate: '2023-01-01',
    summary:
      'Built and managed CRM and web platforms for enterprise clients, growing into a project management role.',
    highlights: [
      'Designed and implemented CRM solutions using React.js, Node.js, and Firebase.',
      'Managed client relationships and project timelines across multiple concurrent engagements.',
      'Grew from individual contributor to leading project delivery for the studio.',
    ],
  },
];

export default work;
