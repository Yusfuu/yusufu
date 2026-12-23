'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';

interface NowPlaying {
  isPlaying: boolean;
  title?: string;
  artist?: string;
  albumArt?: string | null;
  songUrl?: string;
  progress?: number | null;
  duration?: number;
  sampledAt?: number;
}

const PLAYING_INTERVAL = 5_000;
const IDLE_INTERVAL = 15_000;
const OFFLINE_MESSAGES = [
  'shipping code...',
  'in the zone 🎯',
  'git commit -m "vibe"',
  'console.log(life)',
  'brewing coffee ☕',
  'reading the docs',
  'touching grass 🌿',
  'thinking deeply...',
  'npm i happiness',
];

function OfflineMessage() {
  const [index, setIndex] = useState(() => Math.floor(Math.random() * OFFLINE_MESSAGES.length));
  const labelRef = useRef<HTMLSpanElement>(null);
  const messageRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const label = labelRef.current;
    const message = messageRef.current;
    if (!label || !message) return;

    const syncWidth = () => {
      label.style.width = `${message.getBoundingClientRect().width}px`;
    };
    syncWidth();
    const observer = new ResizeObserver(syncWidth);
    observer.observe(message);
    return () => observer.disconnect();
  }, [index]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((current) => (current + 1) % OFFLINE_MESSAGES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className='spotify-offline-label' ref={labelRef}>
      <span className='spotify-offline-message' key={index} ref={messageRef}>
        {OFFLINE_MESSAGES[index]}
      </span>
    </span>
  );
}

function SpotifyIcon() {
  return (
    <svg className='spotify-icon' aria-hidden='true' width='14' height='14' viewBox='0 0 24 24' fill='currentColor'>
      <path d='M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z' />
    </svg>
  );
}

function PlayingBars() {
  return <div className='spotify-bars' aria-hidden='true'><i /><i /><i /></div>;
}

function formatTime(ms: number) {
  const seconds = Math.floor(ms / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

function PlaybackProgress({ progress, duration, sampledAt }: {
  progress: number;
  duration: number;
  sampledAt: number;
}) {
  const [position, setPosition] = useState(() => Math.min(duration, progress + Date.now() - sampledAt));

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (!document.hidden) setPosition(Math.min(duration, progress + Date.now() - sampledAt));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [duration, progress, sampledAt]);

  return (
    <div className='spotify-timing'>
      <progress aria-label='Playback progress' value={position} max={duration} />
      <div className='spotify-time'>
        <span>{formatTime(position)}</span>
        <span>{formatTime(duration)}</span>
      </div>
    </div>
  );
}

export default function SpotifyWidget() {
  const [sample, setSample] = useState<{ track: NowPlaying; at: number }>();
  const [expanded, setExpanded] = useState(false);
  const [failedArtwork, setFailedArtwork] = useState<string>();
  const widgetRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreFocus = useRef(false);

  useEffect(() => {
    let timer: number;
    let request: AbortController | undefined;
    let retryAt = 0;

    async function poll() {
      const controller = new AbortController();
      request = controller;
      const deadline = window.setTimeout(() => controller.abort(), 8000);
      let delay = IDLE_INTERVAL;

      try {
        const response = await fetch('/api/spotify', { signal: controller.signal });
        if (response.status === 429) {
          const retrySeconds = Number(response.headers.get('Retry-After'));
          delay = Math.max(IDLE_INTERVAL, Number.isFinite(retrySeconds) ? retrySeconds * 1000 : 0);
          retryAt = Date.now() + delay;
          return;
        }
        if (!response.ok) return;
        const track: NowPlaying = await response.json();
        if (controller.signal.aborted) return;

        const now = Date.now();
        const age = Math.min(PLAYING_INTERVAL, Math.max(0, now - (track.sampledAt ?? now)));
        setSample({ track, at: now - age });
        if (!track.isPlaying) {
          setExpanded(false);
        } else {
          delay = PLAYING_INTERVAL;
        }
      } catch {
        // Keep the previous sample through transient failures.
      } finally {
        window.clearTimeout(deadline);
        if (request === controller) {
          request = undefined;
          if (!document.hidden) timer = window.setTimeout(poll, delay);
        }
      }
    }

    function stopPolling() {
      window.clearTimeout(timer);
      request?.abort();
      request = undefined;
    }

    function refreshOnReturn() {
      if (document.hidden || request) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(poll, Math.max(0, retryAt - Date.now()));
    }

    function syncVisibility() {
      if (document.hidden) stopPolling();
      else refreshOnReturn();
    }

    if (!document.hidden) timer = window.setTimeout(poll, 1000);
    document.addEventListener('visibilitychange', syncVisibility);
    window.addEventListener('focus', refreshOnReturn);
    return () => {
      stopPolling();
      document.removeEventListener('visibilitychange', syncVisibility);
      window.removeEventListener('focus', refreshOnReturn);
    };
  }, []);

  useEffect(() => {
    if (!expanded) return;
    function closeOnOutsidePress(event: PointerEvent) {
      if (!widgetRef.current?.contains(event.target as Node)) setExpanded(false);
    }

    function closeOnViewportChange() {
      restoreFocus.current = panelRef.current?.contains(document.activeElement) ?? false;
      setExpanded(false);
    }

    document.addEventListener('pointerdown', closeOnOutsidePress);
    window.addEventListener('scroll', closeOnViewportChange, { passive: true });
    window.addEventListener('resize', closeOnViewportChange);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePress);
      window.removeEventListener('scroll', closeOnViewportChange);
      window.removeEventListener('resize', closeOnViewportChange);
    };
  }, [expanded]);

  useLayoutEffect(() => {
    if (expanded) {
      const panel = panelRef.current;
      if (panel && widgetRef.current) {
        const spaceAbove = Math.max(0, widgetRef.current.getBoundingClientRect().top - 24);
        panel.style.setProperty('--spotify-space-above', `${spaceAbove}px`);
        panel.focus({ preventScroll: true });
      }
    } else if (restoreFocus.current) {
      triggerRef.current?.focus({ preventScroll: true });
      restoreFocus.current = false;
    }
  }, [expanded]);

  if (!sample) return null;
  const { track, at } = sample;
  const artwork = track.albumArt === failedArtwork ? null : track.albumArt;
  const trackInfo = (
    <>
      <p className='spotify-title'>{track.title ?? 'Now playing'}</p>
      {track.artist && <p className='spotify-artist'>{track.artist}</p>}
    </>
  );

  return (
    <div
      className='spotify-widget'
      ref={widgetRef}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !expanded) return;
        restoreFocus.current = true;
        setExpanded(false);
      }}>
      {track.isPlaying ? (
        <button
          className='spotify-pill'
          type='button'
          ref={triggerRef}
          hidden={expanded}
          aria-expanded={expanded}
          aria-label={`Now playing: ${track.title ?? 'Spotify'}`}
          onClick={() => setExpanded(true)}>
          <SpotifyIcon />
          <PlayingBars />
          <span className='spotify-pill-title' title={track.title}>{track.title ?? 'Now playing'}</span>
          {artwork && (
            <Image
              key={artwork}
              src={artwork}
              alt=''
              width={22}
              height={22}
              onError={() => setFailedArtwork(artwork)}
            />
          )}
        </button>
      ) : (
        <div className='spotify-pill spotify-offline'>
          <SpotifyIcon />
          <OfflineMessage />
        </div>
      )}
      <AnimatePresence>
        {expanded && track.isPlaying && (
          <motion.div
            key='player'
            className='spotify-panel'
            ref={panelRef}
            tabIndex={-1}
            role='region'
            aria-label='Spotify playback details'
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}>
            {artwork && (
              <div className='spotify-art'>
                <Image
                  key={artwork}
                  src={artwork}
                  alt=''
                  fill
                  sizes='(max-width: 300px) calc(100vw - 40px), 260px'
                  onError={() => setFailedArtwork(artwork)}
                />
                <div className='spotify-art-indicator'><PlayingBars /></div>
              </div>
            )}
            <div className='spotify-track'>
              {track.songUrl ? (
                <a className='spotify-track-info' href={track.songUrl} target='_blank' rel='noreferrer'>
                  {trackInfo}
                </a>
              ) : <div className='spotify-track-info'>{trackInfo}</div>}
              {track.duration && track.progress != null ? (
                <PlaybackProgress key={at} duration={track.duration} progress={track.progress} sampledAt={at} />
              ) : null}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
