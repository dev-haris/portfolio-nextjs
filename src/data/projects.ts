export interface Project {
  title: string;
  subtitle?: string;
  link?: string;
  image: string;
  date: string;
  desc: string;
  tech?: string[];
  featured?: boolean;
}

const data: Project[] = [
  {
    title: 'Enterprise CRM Platform',
    subtitle: 'Origami Studios',
    image: '/images/projects/nearestdollar.jpg',
    date: '2021-06-01',
    desc: 'Built and maintained a full-featured CRM platform for enterprise clients, including custom workflows, reporting dashboards, and third-party integrations.',
    tech: ['React.js', 'Node.js', 'Firebase', 'AWS'],
    featured: true,
  },
];

export default data;
