export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}

const testimonials: Testimonial[] = [
  {
    quote:
      'Muhammad is one of the most driven engineers I have worked with. He has a rare ability to balance technical depth with clear communication — our team shipped faster and with more confidence under his leadership.',
    name: 'Colleague Name',
    role: 'Senior Engineer',
    company: 'iHorizons',
  },
  {
    quote:
      'Working with Muhammad was a game-changer for our delivery pipeline. He brought structure, accountability, and a genuine passion for quality that elevated everyone around him.',
    name: 'Colleague Name',
    role: 'Product Manager',
    company: 'Crewlogix Technologies',
  },
  {
    quote:
      'Muhammad consistently goes beyond the technical spec — he thinks about the user, the system, and the team simultaneously. An outstanding engineer and a natural leader.',
    name: 'Colleague Name',
    role: 'Engineering Director',
    company: 'Origami Studios',
  },
];

export default testimonials;
