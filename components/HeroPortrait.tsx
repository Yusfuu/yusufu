'use client';

import FoxFace from './FoxFace';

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
      <FoxFace />
    </div>
  );
}
