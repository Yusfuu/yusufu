import { SectionHeader } from './SectionHeader';

export default function About() {
  return (
    <section className='portfolio-section' id='about' aria-labelledby='about-title'>
      <SectionHeader id='about-title' heading='About me' />
      <p className='section-copy'>
        I work on digital insurance products at SanlamAllianz and previously worked
        on hotel booking infrastructure at Nuitee. My background spans web
        interfaces, mobile apps, and backend APIs.
      </p>
    </section>
  );
}
