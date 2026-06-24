import Link from 'next/link';

const works = [
  {
    company: 'iHorizons · Ooredoo Qatar',
    year: "'24 – Now",
    title: 'Enterprise Front-End Platform',
    desc: "Leading front-end engineering for Qatar's largest telecom — delivering production-grade web applications to millions of subscribers.",
    href: '/resume',
  },
  {
    company: 'Crewlogix Technologies',
    year: "'19 – '24",
    title: 'Engineering Leadership & Delivery',
    desc: 'Grew from individual contributor to Technical Team Lead — establishing CI/CD pipelines, mentoring engineers, and owning cross-functional delivery across multiple product lines.',
    href: '/resume',
  },
  {
    company: 'Origami Studios',
    year: "'18 – '24",
    title: 'Enterprise CRM Platform',
    desc: 'Built and led delivery of CRM and web platforms for enterprise clients in New Jersey — managing both engineering teams and client relationships end-to-end.',
    href: '/projects',
  },
];

export default function SelectedWork() {
  return (
    <section className="selected-work">
      <div className="selected-work-inner">
        <header className="selected-work-header">
          <span className="selected-work-label">Selected Work</span>
          <span className="selected-work-year">'25</span>
        </header>

        <div className="work-items">
          {works.map(({ company, year, title, desc, href }) => (
            <Link key={title} href={href} className="work-item">
              <div className="work-item-body">
                <div className="work-item-meta">
                  <span className="work-item-company">{company}</span>
                  <span className="work-item-year">{year}</span>
                </div>
                <h3 className="work-item-title">{title}</h3>
                <p className="work-item-desc">{desc}</p>
              </div>
              <span className="work-item-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
