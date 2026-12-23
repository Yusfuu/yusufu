import Image from 'next/image';
import { socialLinks } from '@/lib/constants';

export default function SocialLinks() {
  return (
    <ul className='social-links' aria-label='Social profiles'>
      {socialLinks.map(({ name, url }) => (
        <li key={name}>
          <a href={url} target='_blank' rel='noreferrer'>
            <Image src={`/icons/${name}.svg`} alt='' width={15} height={15} />
            {name}
          </a>
        </li>
      ))}
    </ul>
  );
}
