'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const CopyButton = ({ copy }: { copy: string }) => {
  const [state, setState] = useState<'idle' | 'copied' | 'error'>('idle');

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(copy);
      setState('copied');
      setTimeout(() => setState('idle'), 2000);
    } catch {
      setState('error');
      setTimeout(() => setState('idle'), 2000);
    }
  };

  const isCopied = state === 'copied';
  const isError = state === 'error';

  return (
    <motion.button
      onClick={handleCopy}
      aria-label={isCopied ? 'Copied!' : 'Copy email address'}
      whileTap={{ scale: 0.92 }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '32px',
        height: '32px',
        borderRadius: '6px',
        border: `1px solid ${isCopied ? 'rgba(34,197,94,0.5)' : isError ? 'rgba(239,68,68,0.5)' : 'rgba(0,212,255,0.3)'}`,
        background: isCopied
          ? 'rgba(34,197,94,0.08)'
          : isError
            ? 'rgba(239,68,68,0.08)'
            : 'rgba(0,212,255,0.05)',
        cursor: 'pointer',
        flexShrink: 0,
        transition: 'border-color 0.2s, background 0.2s',
        padding: 0,
      }}>
      <AnimatePresence mode='wait'>
        {isCopied ? (
          <motion.svg
            key='check'
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.18 }}
            width='14'
            height='14'
            viewBox='0 0 24 24'
            fill='none'
            stroke='#22c55e'
            strokeWidth='2.5'
            strokeLinecap='round'
            strokeLinejoin='round'>
            <polyline points='20 6 9 17 4 12' />
          </motion.svg>
        ) : isError ? (
          <motion.svg
            key='error'
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.18 }}
            width='14'
            height='14'
            viewBox='0 0 24 24'
            fill='none'
            stroke='#ef4444'
            strokeWidth='2.5'
            strokeLinecap='round'
            strokeLinejoin='round'>
            <line x1='18' y1='6' x2='6' y2='18' />
            <line x1='6' y1='6' x2='18' y2='18' />
          </motion.svg>
        ) : (
          <motion.svg
            key='copy'
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.18 }}
            width='14'
            height='14'
            viewBox='0 0 24 24'
            fill='none'
            stroke='var(--color-cyan)'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'>
            <rect x='9' y='9' width='13' height='13' rx='2' ry='2' />
            <path d='M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1' />
          </motion.svg>
        )}
      </AnimatePresence>
    </motion.button>
  );
};
