'use client';

import { animate, useMotionValue, useMotionValueEvent } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';

// All coordinates follow the original 1024px artwork.
function drawFace(ctx: CanvasRenderingContext2D, image: HTMLImageElement, amount: number) {
  ctx.clearRect(0, 0, 1024, 1024);
  ctx.canvas.style.opacity = String(Math.min(1, amount * 8));
  if (!amount) return;

  // Feather the patch of sky that appears behind the raised jaw.
  ctx.save();
  ctx.clip(new Path2D('M700 574 L778 505 H990 V735 H700 Z'));
  ctx.translate(700, 618);
  ctx.scale(1.55, 1);
  const sky = ctx.createRadialGradient(65, 0, 87, 65, 0, 113);
  sky.addColorStop(0, 'black');
  sky.addColorStop(1, 'transparent');
  ctx.fillStyle = sky;
  ctx.fillRect(0, -113, 180, 226);
  ctx.restore();
  ctx.save();
  ctx.globalCompositeOperation = 'source-in';
  ctx.drawImage(image, 664, 330, 1024, 1024);
  ctx.restore();

  // Sample nearby fur and sky to cover the open eyes.
  const blink = Math.min(1, amount * 1.65);
  for (const [x, y, radius] of [[534, 555, 25], [617, 339, 22]]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    ctx.arc(0, 0, radius + 4, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(image, 62 - x, -y, 1024, 1024);
    ctx.rotate(-0.45);
    ctx.scale(radius / 25, radius / 25);
    ctx.beginPath();
    ctx.moveTo(-21, 7 * blink);
    ctx.bezierCurveTo(-21, -28 + 9 * blink, 21, -28 + 9 * blink, 21, 7 * blink);
    ctx.bezierCurveTo(21, 28 - 47 * blink, -21, 28 - 47 * blink, -21, 7 * blink);
    ctx.closePath();
    ctx.fillStyle = ctx.strokeStyle = '#21171a';
    ctx.lineWidth = 8;
    ctx.lineJoin = 'round';
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Keep the hinge fixed while lifting the tip of the lower jaw.
  ctx.save();
  ctx.translate(700, 0);
  ctx.transform(1 - amount * 0.1, -amount * 0.65, 0, 1, 0, 0);
  ctx.translate(-700, 0);
  ctx.clip(new Path2D(
    'M700 574 L768 585 L793 543 L806 543 L816 594 L908 608 Q915 624 865 661 L746 694 Q724 705 729 752 L700 750 Z',
  ));
  ctx.drawImage(image, 0, 0, 1024, 1024);
  ctx.restore();
}

export default function FoxFace() {
  const portrait = useRef<HTMLImageElement>(null);
  const overlay = useRef<HTMLCanvasElement>(null);
  const expression = useMotionValue(0);

  useMotionValueEvent(expression, 'change', (amount) => {
    const ctx = overlay.current?.getContext('2d');
    if (ctx && portrait.current) drawFace(ctx, portrait.current, amount);
  });

  function reactToClick() {
    if (!portrait.current?.naturalWidth || expression.isAnimating()) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      expression.set(1);
      animate(expression, 0, { delay: 0.45, duration: 0 });
      return;
    }
    animate(expression, [0, 1, 0.86, 0], {
      duration: 0.64,
      times: [0, 0.28, 0.48, 1],
      ease: 'easeInOut',
    });
  }

  return (
    <button type='button' className='hero-portrait' aria-label='Make the fox blink' onClick={reactToClick}>
      <Image
        ref={portrait}
        draggable={false}
        style={{ display: 'block', width: '100%', height: 'auto' }}
        src='/pmdr.webp'
        alt=''
        width={400}
        height={400}
        sizes='(max-width: 395px) 58vw, (max-width: 800px) 230px, (max-width: 845px) 245px, (max-width: 1310px) 29vw, 380px'
        preload
      />
      <canvas
        ref={overlay}
        width={1024}
        height={1024}
        aria-hidden='true'
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      />
    </button>
  );
}
