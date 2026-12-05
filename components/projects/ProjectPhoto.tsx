import { SITE_URL } from '@/lib/site';
import Image from 'next/image';
import { useState } from 'react';
import optimizedImageHosts from '@/lib/projects/optimizedImageHosts.json';
import { readProjectAsset } from '@/lib/projects/media';
import { useLanguage } from '@/context/LanguageContext';

export default function ProjectPhoto({
  src,
  alt,
  sizes,
  priority = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
}) {
  const { t } = useLanguage();
  const [failedSrc, setFailedSrc] = useState('');
  const url = readProjectAsset(src);
  if (!url || failedSrc === src)
    return <span className="photo-unavailable">{t.portfolio.photoUnavailable}</span>;
  return (
    <Image
      src={url.origin === SITE_URL ? `${url.pathname}${url.search}` : url.href}
      unoptimized={url.origin !== SITE_URL && !optimizedImageHosts.includes(url.hostname)}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      onError={() => setFailedSrc(src)}
    />
  );
}
