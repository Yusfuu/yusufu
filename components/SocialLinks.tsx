import { socialLinks } from '@/lib/constants';

export default function SocialLinks() {
  return (
    <ul className='social-links' aria-label='Social profiles'>
      {socialLinks.map(({ name, url }) => (
        <li key={name}>
          <a href={url} target='_blank' rel='noreferrer'>
            {name} <span aria-hidden='true'>↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
