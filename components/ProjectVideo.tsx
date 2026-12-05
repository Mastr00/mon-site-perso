import { useLanguage } from '../context/LanguageContext';
import type { ProjectVideo as Video } from '../lib/projectMedia';

export default function ProjectVideo({ video, title }: { video: Video; title: string }) {
  const { t } = useLanguage();
  const label = `${t.portfolio.videoTitle} — ${title}`;

  return (
    <div className="story-video">
      {video.kind === 'youtube' && (
        <iframe
          src={video.src}
          title={label}
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      )}
      {video.kind === 'file' && (
        <video
          src={video.src}
          aria-label={label}
          controls
          muted
          loop
          playsInline
          preload="metadata"
        />
      )}
      {video.kind === 'image' && (
        // Animated GIFs lose their animation through next/image, so use a plain <img>.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={video.src} alt={label} loading="lazy" />
      )}
    </div>
  );
}
