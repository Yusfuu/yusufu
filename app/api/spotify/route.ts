import { NextResponse } from 'next/server';

const CLIENT_ID = process.env.SPOTIFY_CLIENT_ID;
const CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET;
const REFRESH_TOKEN = process.env.SPOTIFY_REFRESH_TOKEN;
const SPOTIFY_API = 'https://api.spotify.com/v1/me/player/currently-playing';
const PLAYBACK_HEADERS = {
  'Cache-Control': 'public, max-age=0, must-revalidate',
  'Vercel-CDN-Cache-Control': 'max-age=3',
};

let cachedToken = '';
let tokenExpiresAt = 0;
let refreshRequest: Promise<string> | undefined;

async function refreshAccessToken() {
  const basic = Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString('base64');
  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: { Authorization: `Basic ${basic}` },
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: REFRESH_TOKEN ?? '',
    }),
    cache: 'no-store',
    signal: AbortSignal.timeout(4000),
  });
  if (!response.ok) throw new Error('Spotify token refresh failed');

  const { access_token, expires_in } = await response.json();
  if (!access_token) throw new Error('Spotify token response was empty');

  cachedToken = access_token;
  tokenExpiresAt = Date.now() + expires_in * 1000 - 60_000;
  return cachedToken;
}

function getAccessToken() {
  if (Date.now() < tokenExpiresAt) return cachedToken;

  refreshRequest ??= refreshAccessToken().finally(() => {
    refreshRequest = undefined;
  });
  return refreshRequest;
}

function getPlayback(token: string) {
  return fetch(SPOTIFY_API, {
    headers: { Authorization: `Bearer ${token}` },
    cache: 'no-store',
    signal: AbortSignal.timeout(4000),
  });
}

export async function GET() {
  if (!CLIENT_ID || !CLIENT_SECRET || !REFRESH_TOKEN) {
    return NextResponse.json({ isPlaying: false });
  }
  try {
    const token = await getAccessToken();
    let response = await getPlayback(token);

    if (response.status === 401) {
      if (cachedToken === token) tokenExpiresAt = 0;
      response = await getPlayback(await getAccessToken());
    }
    if (response.status === 204) {
      return NextResponse.json({ isPlaying: false }, { headers: PLAYBACK_HEADERS });
    }
    if (response.status === 429) {
      return NextResponse.json({ isPlaying: false }, {
        status: 429,
        headers: { 'Retry-After': response.headers.get('Retry-After') ?? '30' },
      });
    }
    if (!response.ok) return NextResponse.json({ isPlaying: false }, { status: 502 });

    const data = await response.json();
    if (!data?.item || !data.is_playing) {
      return NextResponse.json({ isPlaying: false }, { headers: PLAYBACK_HEADERS });
    }

    const item = data.item;
    return NextResponse.json({
      isPlaying: true,
      title: item.name,
      artist: item.artists?.map((artist: { name: string }) => artist.name).join(', '),
      album: item.album?.name,
      albumArt: item.album?.images?.[0]?.url ?? null,
      songUrl: item.external_urls?.spotify,
      progress: data.progress_ms ?? null,
      duration: item.duration_ms,
      sampledAt: Date.now(),
    }, { headers: PLAYBACK_HEADERS });
  } catch {
    return NextResponse.json({ isPlaying: false }, { status: 502 });
  }
}
