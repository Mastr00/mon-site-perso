import Link from 'next/link';
import { ProjectSticker } from '@/components/drawings/ProjectDrawing';
import { useLanguage } from '@/context/LanguageContext';
import type { ProjectCategory } from '@/lib/projects/categories';
import { projectPhoto, projectText, projectTitle } from '@/lib/projects/presentation';
import type { Project } from '@/lib/projects/types';
import ProjectPhoto from './ProjectPhoto';

export default function ProjectCard({
  project,
  category = 'all',
}: {
  project: Project;
  category?: ProjectCategory;
}) {
  const { t, locale } = useLanguage();
  const title = projectTitle(project, locale);
  const photo = projectPhoto(project);
  return (
    <article className="work-card">
      <Link
        href={{
          pathname: '/projects/[id]',
          query: category === 'all' ? { id: project.id } : { id: project.id, categorie: category },
        }}
        className="drawing-link"
      >
        <div className={photo ? 'work-cover' : 'work-cover is-drawn'}>
          {photo && (
            <div className="photo-frame">
              <ProjectPhoto src={photo} alt="" sizes="(min-width: 800px) 548px, 95vw" />
            </div>
          )}
          <ProjectSticker id={project.id} />
        </div>
        <h2>{title}</h2>
      </Link>
      <p>{projectText(project.desc, locale)}</p>
      <div className="work-meta">
        <span>{project.tags.join(', ')}</span>
        {project.repo && (
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            aria-label={`${t.portfolio.sourceCode}, ${title}`}
          >
            {t.portfolio.sourceCode}
          </a>
        )}
      </div>
    </article>
  );
}
