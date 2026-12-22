import HeroPortrait from './HeroPortrait';
import { HEADLINE } from '@/lib/constants';

export default function Hero() {
  return (
    <section className='hero' aria-labelledby='hero-title'>
      <div className='hero-layout'>
        <div className='hero-copy'>
          <p className='eyebrow'>Casablanca, Morocco</p>
          <h1 id='hero-title'>Youssef Hajjari</h1>
          <p className='hero-headline'>{HEADLINE}</p>
          <p className='hero-description'>
            I build web and mobile apps with React, Next.js, and React Native,
            and APIs with TypeScript, Node.js, and NestJS, always with performance and DX in mind.
          </p>
          <div className='hero-actions'>
            <a className='button-link button-primary' href='#experience'>View experience</a>
            <a className='button-link' href='#contact'>Get in touch</a>
          </div>
        </div>

        <HeroPortrait />
      </div>
    </section>
  );
}
