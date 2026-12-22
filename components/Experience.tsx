import { SectionHeader } from './SectionHeader';

const experience = [
  {
    company: 'SanlamAllianz',
    url: 'https://sanlamallianz.ma/fr/',
    role: 'Full-Stack Developer',
    dates: 'Jun 2024 – Present',
    location: 'Casablanca, Morocco',
    description: 'Develop digital platforms for insurance products and services.',
  },
  {
    company: 'Nuitee',
    url: 'https://nuitee.com/',
    role: 'Full-Stack Developer',
    dates: 'Nov 2023 – May 2024',
    location: 'Casablanca, Morocco',
    description: 'Worked on the infrastructure behind hotel bookings.',
  },
  {
    company: 'Bubbo SM',
    url: 'https://www.linkedin.com/company/bubbo/home/',
    role: 'Full-Stack Developer',
    dates: 'Mar 2023 – Oct 2023',
    location: 'Spain · Remote',
    description: 'Worked on a streaming recommendation app.',
  },
  {
    company: 'Norsys Group',
    url: 'https://www.norsys.fr/agence-marrakech/',
    role: 'Full-Stack Developer',
    dates: 'Jul 2022 – Jun 2023',
    location: 'Marrakech, Morocco',
  },
];

export default function Experience() {
  return (
    <section className='portfolio-section' id='experience' aria-labelledby='experience-title'>
      <SectionHeader id='experience-title' heading='Experience' />
      <ol className='experience-list'>
        {experience.map(({ company, role, dates, location, description, url }) => (
          <li className='experience-entry' key={company}>
            <p className='entry-meta'>{dates}</p>
            <div>
              <h3>
                {url ? (
                  <a className='experience-link' href={url} target='_blank' rel='noreferrer'>
                    {company}
                  </a>
                ) : company}
              </h3>
              {role && <p>{role}{location && <> · {location}</>}</p>}
              {description && <p className='entry-description'>{description}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
