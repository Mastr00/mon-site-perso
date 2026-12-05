import { SITE_URL, PERSON_ID } from '@/lib/site';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import { projectText, projectTitle } from '@/lib/projects/presentation';
import ProjectViewer from '@/components/projects/ProjectViewer';
import ProjectVideo from '@/components/projects/ProjectVideo';
import { readProjectAsset, readProjectVideo } from '@/lib/projects/media';
import { categoryUrl, readCategory } from '@/lib/projects/categories';
import type { Project } from '@/lib/projects/types';
import { useLanguage } from '@/context/LanguageContext';
import SEO from '@/components/layout/SEO';

export default function ProjectStory({ project }: { project: Project }) {
  const { t, locale } = useLanguage();
  const { query } = useRouter();

  if (!project) return <div>{t.portfolio.notFound}</div>;

  const cleanTitle = projectTitle(project, locale);
  const descStr = projectText(project.descShort, locale);
  const projectUrl = `${SITE_URL}/projects/${encodeURIComponent(project.id)}`;
  const projectImage = readProjectAsset(project.image)?.href;
  const seoDescription = descStr || projectText(project.desc, locale);
  const video = readProjectVideo(project.video ?? '');
  const metrics = project.metrics ?? [];

  return (
    <>
      <SEO
        title={`${cleanTitle} – Mehdi Mamdouh`}
        locale={locale}
        description={seoDescription}
        image={project.image}
        url={projectUrl}
        keywords={[
          cleanTitle,
          `${cleanTitle} Mehdi Mamdouh`,
          ...project.tags,
          ...project.hardware,
          'projet électronique',
          'projet electronique',
          'projet IoT',
          'systèmes embarqués',
          'systemes embarques',
          'ESP32',
          'portfolio Mehdi Mamdouh',
        ]}
        type="article"
        structuredData={{
          '@type': 'CreativeWork',
          '@id': `${projectUrl}#project`,
          name: cleanTitle,
          headline: cleanTitle,
          description: seoDescription,
          url: projectUrl,
          image: projectImage,
          creator: {
            '@id': PERSON_ID,
          },
          keywords: [...project.tags, ...project.hardware, 'électronique', 'IoT'].join(', '),
        }}
      />

      <article className="page-width project-story">
        <Link className="text-link back-link" href={categoryUrl(readCategory(query.categorie))}>
          <ArrowLeft size={16} aria-hidden="true" />
          {t.portfolio.back}
        </Link>
        <div className="story-cover">
          <header className="story-head">
            <div className="page-heading">
              <h1>{cleanTitle}</h1>
              <p>{descStr}</p>
            </div>
            <div className="story-actions">
              {project.demo && project.demo !== '#' && (
                <a className="ink-button" href={project.demo} target="_blank" rel="noreferrer">
                  {t.portfolio.demo}
                  <ArrowUpRight size={16} />
                </a>
              )}
              {project.repo && (
                <a className="text-link" href={project.repo} target="_blank" rel="noreferrer">
                  <Github size={16} />
                  {t.portfolio.sourceCode}
                </a>
              )}
            </div>
          </header>
          {project.image && (
            <ProjectViewer key={project.id} src={project.image} title={cleanTitle} />
          )}
        </div>
        {metrics.length > 0 && (
          <dl className="story-metrics" aria-label={t.portfolio.metrics}>
            {metrics.map((metric) => (
              <div key={`${metric.value}-${metric.label.fr}`}>
                <dt>{projectText(metric.label, locale)}</dt>
                <dd>{metric.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className="story-body">
          <aside>
            <h2>{t.portfolio.hardware}</h2>
            <ul>
              {[...new Set([...project.hardware, ...project.tags])].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>
          <div>
            {(['idea', 'challenges', 'solution'] as const).map((key) => {
              const copy = projectText(project[key], locale);
              return (
                copy && (
                  <section key={key}>
                    <h2>{t.portfolio[key]}</h2>
                    <p>{copy}</p>
                  </section>
                )
              );
            })}
            {video && (
              <section>
                <h2>{t.portfolio.inAction}</h2>
                <ProjectVideo video={video} title={cleanTitle} />
              </section>
            )}
            {project.schematic && (
              <section>
                <h2>{t.portfolio.schematic}</h2>
                <ProjectViewer
                  key={`${project.id}-schematic`}
                  src={project.schematic}
                  title={`${t.portfolio.schematic} — ${cleanTitle}`}
                  enlargeLabel={t.portfolio.enlargeSchematic}
                  fit="contain"
                  priority={false}
                />
              </section>
            )}
          </div>
        </div>
      </article>
    </>
  );
}
