import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Github } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { BilingualText, Locale, Project } from '../types';
import type { ProjectCategory } from '../lib/projectCategories';

export type ProjectSummary = Pick<
  Project,
  'id' | 'title' | 'desc' | 'descShort' | 'image' | 'tags' | 'repo'
>;

export function projectText(text: BilingualText | string, locale: Locale) {
  return typeof text === 'string' ? text : text[locale] || text.fr || text.en;
}

export function projectTitle(project: Pick<Project, 'title'>, locale: Locale) {
  return projectText(project.title, locale)
    .replace(/^[^\p{L}\p{N}]+/u, '')
    .trim();
}

export function ProjectPhoto({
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
  if (!src || failedSrc === src)
    return <span className="photo-unavailable">{t.portfolio.photoUnavailable}</span>;
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      onError={() => setFailedSrc(src)}
    />
  );
}

export default function ProjectCard({
  project,
  compact = false,
  category = 'all',
}: {
  project: ProjectSummary;
  compact?: boolean;
  category?: ProjectCategory;
}) {
  const { t, locale } = useLanguage();
  const Heading = compact ? 'h3' : 'h2';
  const title = projectTitle(project, locale);
  return (
    <article className="work-card">
      <Link
        href={{
          pathname: '/projects/[id]',
          query: category === 'all' ? { id: project.id } : { id: project.id, categorie: category },
        }}
        className="work-link"
      >
        {project.image && (
          <div className="work-photo">
            <ProjectPhoto
              src={project.image}
              alt=""
              sizes={compact ? '(min-width: 760px) 32vw, 95vw' : '(min-width: 760px) 48vw, 95vw'}
            />
          </div>
        )}
        <div className="work-heading">
          <Heading>{title}</Heading>
          <ArrowRight size={20} aria-hidden="true" />
        </div>
      </Link>
      <p>{projectText(compact ? project.descShort : project.desc, locale)}</p>
      <div className="work-meta">
        <span>{project.tags.join(' · ')}</span>
        {!compact && project.repo && (
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            aria-label={`${t.portfolio.sourceCode} — ${title}`}
          >
            <Github size={16} aria-hidden="true" />
            {t.portfolio.sourceCode}
          </a>
        )}
      </div>
    </article>
  );
}
