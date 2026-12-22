'use client';

import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    return localStorage.getItem('yh-theme') === 'light' ? 'light' : 'dark';
  });
  const nextTheme = theme === 'dark' ? 'light' : 'dark';

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <button
      className='theme-toggle'
      type='button'
      onClick={() => {
        setTheme(nextTheme);
        localStorage.setItem('yh-theme', nextTheme);
      }}
      aria-label={`Switch to ${nextTheme} mode`}>
      <svg
        key={nextTheme}
        aria-hidden='true'
        width='16'
        height='16'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'>
        {nextTheme === 'light' ? (
          <>
            <circle cx='12' cy='12' r='4' />
            <path d='M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5' />
          </>
        ) : (
          <path d='M20.8 14.1A9 9 0 0 1 9.9 3.2a9 9 0 1 0 10.9 10.9Z' />
        )}
      </svg>
    </button>
  );
}
