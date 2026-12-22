import Image from 'next/image';
import { techs } from '@/lib/constants';
import { SectionHeader } from './SectionHeader';

export default function Skills() {
  return (
    <section className='portfolio-section' id='skills' aria-labelledby='skills-title'>
      <SectionHeader id='skills-title' heading='Technical skills' />
      <div className='skills-grid'>
        {techs.map(({ category, items }) => (
          <div className='skill-group' key={category}>
            <h3>{category}</h3>
            <ul className='skill-list'>
              {items.map(({ name, icon, url }) => (
                <li key={name}>
                  <a className='skill-chip' href={url} target='_blank' rel='noreferrer'>
                    <Image src={`/icons/${icon}.svg`} alt='' width={20} height={20} />
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
