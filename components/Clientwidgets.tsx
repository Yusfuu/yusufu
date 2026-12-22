'use client';

import { MotionConfig } from 'framer-motion';
import dynamic from 'next/dynamic';

const SpotifyWidget = dynamic(() => import('@/components/SpotifyWidget'), {
  ssr: false,
});
const ThemeToggle = dynamic(() => import('@/components/ThemeToggle'), {
  ssr: false,
});

export default function ClientWidgets() {
  return (
    <MotionConfig reducedMotion='user'>
      <ThemeToggle />
      <SpotifyWidget />
    </MotionConfig>
  );
}
