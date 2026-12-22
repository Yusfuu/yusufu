'use client';

import Image from 'next/image';

export default function HeroPortrait() {
  return (
    <div
      className='hero-image-wrapper'
      onPointerMove={({ currentTarget, pointerType, clientX, clientY }) => {
        if (pointerType !== 'mouse') return;
        const { left, top, width, height } = currentTarget.getBoundingClientRect();
        currentTarget.style.setProperty('--tilt-x', `${(0.5 - (clientY - top) / height) * 16}deg`);
        currentTarget.style.setProperty('--tilt-y', `${((clientX - left) / width - 0.5) * 16}deg`);
      }}
      onPointerLeave={({ currentTarget }) => {
        currentTarget.style.removeProperty('--tilt-x');
        currentTarget.style.removeProperty('--tilt-y');
      }}>
      <Image
        className='hero-portrait'
        src='/pmdr.webp'
        alt=''
        width={400}
        height={400}
        sizes='(max-width: 395px) 58vw, (max-width: 800px) 230px, (max-width: 845px) 245px, (max-width: 1310px) 29vw, 380px'
        preload
      />
    </div>
  );
}
