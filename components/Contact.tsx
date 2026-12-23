import { EMAIL } from '@/lib/constants';
import { SectionHeader } from './SectionHeader';
import { CopyButton } from './CopyButton';
import SocialLinks from './SocialLinks';

export default function Contact() {
  return (
    <section
      className='portfolio-section contact'
      id='contact'
      aria-labelledby='contact-title'>
      <SectionHeader id='contact-title' heading='Let’s Build Something.' />
      <p className='section-copy'>
        I’m open to remote full-stack and mobile development roles and new
        projects. Whether you’d like to talk code, collaborate, or just say hi,
        I’d love to hear from you.
      </p>
      <div className='contact-email'>
        <a href={`mailto:${EMAIL}`} title='Send an email'>
          {EMAIL}
        </a>
        <CopyButton copy={EMAIL} />
      </div>
      <SocialLinks />
    </section>
  );
}
