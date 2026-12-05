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

/**
 * Turns the URL stored for a project into something the page can render:
 * a privacy-friendly YouTube embed, a <video> file or an animated image.
 * Returns null for anything else so that a typo never breaks the page.
 */
export function readProjectVideo(value: string): ProjectVideo | null {
  const raw = value.trim();
  if (!raw) return null;
  let url: URL;
  try {
    url = new URL(raw, 'https://mmsa.app');
  } catch {
    return null;
  }
  if (url.protocol !== 'https:' && !raw.startsWith('/')) return null;

  const id = youtubeId(url);
  if (id) return { kind: 'youtube', src: `https://www.youtube-nocookie.com/embed/${id}` };

  const path = url.pathname.toLowerCase();
  const src = raw.startsWith('/') ? url.pathname : url.href;
  if (/\.(mp4|webm)$/.test(path)) return { kind: 'file', src };
  if (/\.(gif|webp|png|jpe?g)$/.test(path)) return { kind: 'image', src };
  return null;
}
