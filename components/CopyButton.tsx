'use client';

import { useEffect, useState } from 'react';

export const CopyButton = ({ copy }: { copy: string }) => {
  const [state, setState] = useState<'idle' | 'copied' | 'error'>('idle');

  useEffect(() => {
    if (state === 'idle') return;
    const timeout = setTimeout(() => setState('idle'), 2000);
    return () => clearTimeout(timeout);
  }, [state]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copy);
      setState('copied');
    } catch {
      setState('error');
    }
  };

  return (
    <>
      <button
        className='copy-button'
        data-state={state}
        type='button'
        onClick={handleCopy}
        aria-label='Copy email address'
        title='Copy email address'>
        <svg aria-hidden='true' width='16' height='16' viewBox='0 0 24 24' fill='none'
          stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round'>
          {state === 'copied' ? <path d='m5 12 4 4L19 6' /> : state === 'error' ? (
            <path d='M12 7v6m0 4h.01' />
          ) : (
            <>
              <rect x='8' y='8' width='12' height='12' rx='2' />
              <path d='M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2' />
            </>
          )}
        </svg>
      </button>
      <span className='visually-hidden' role='status'>
        {state === 'copied' ? 'Email address copied.' : state === 'error' ? 'Could not copy the email address.' : ''}
      </span>
    </>
  );
};
