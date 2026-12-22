import Hero from '@/components/Hero';
import About from '@/components/About';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';
import GrainOverlay from '@/components/GrainOverlay';
import ClientWidgets from '@/components/Clientwidgets';
import { SpeedInsights } from '@vercel/speed-insights/next';

export default function Home() {
  return (
    <>
      <a className='skip-link' href='#content'>Skip to content</a>
      <GrainOverlay />
      <div className='site-grid' aria-hidden='true' />
      <main id='content' tabIndex={-1}>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <ClientWidgets />
      <footer className='site-footer'>
        <p>
          Built with ❤️ using{' '}
          <a href='https://nextjs.org/' target='_blank' rel='noreferrer'>Next.js</a>
          {' · '}
          <a href='https://www.framer.com/motion/' target='_blank' rel='noreferrer'>Framer Motion</a>
        </p>
        <p>© 2026 Youssef Hajjari</p>
      </footer>
      <SpeedInsights />
    </>
  );
}
