import { SITE_URL } from '../site';
export type ProjectVideo =
  | { kind: 'youtube'; src: string }
  | { kind: 'file'; src: string }
  | { kind: 'image'; src: string };

const YOUTUBE_ID = /^[\w-]{11}$/;

function youtubeId(url: URL): string | null {
  const host = url.hostname.replace(/^(www\.|m\.)/, '');
  let id: string | null = null;
  if (host === 'youtu.be') id = url.pathname.slice(1);
  else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    if (url.pathname === '/watch') id = url.searchParams.get('v');
    else {
      const match = url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/);
      id = match?.[1] ?? null;
    }
  }
  return id && YOUTUBE_ID.test(id) ? id : null;
}

export function readProjectAsset(value: string): URL | null {
  const raw = value.trim();
  if (!raw) return null;
  try {
    const url = new URL(raw, SITE_URL);
    return url.protocol === 'https:' ? url : null;
  } catch {
    return null;
  }
}

export function readProjectVideo(value: string): ProjectVideo | null {
  const url = readProjectAsset(value);
  if (!url) return null;

  const id = youtubeId(url);
  if (id) return { kind: 'youtube', src: `https://www.youtube-nocookie.com/embed/${id}` };

  const path = url.pathname.toLowerCase();
  const local = value.trim().startsWith('/') && url.origin === SITE_URL;
  const src = local ? `${url.pathname}${url.search}${url.hash}` : url.href;
  if (/\.(mp4|webm)$/.test(path)) return { kind: 'file', src };
  if (/\.(gif|webp|png|jpe?g)$/.test(path)) return { kind: 'image', src };
  return null;
}
