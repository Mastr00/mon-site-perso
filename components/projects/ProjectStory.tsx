import { SITE_URL, PERSON_ID } from '@/lib/site';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ProjectSticker } from '@/components/drawings/ProjectDrawing';
import { projectPhoto, projectText, projectTitle } from '@/lib/projects/presentation';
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
  const photo = projectPhoto(project);
  const descStr = projectText(project.descShort, locale);
  const projectUrl = `${SITE_URL}/projects/${encodeURIComponent(project.id)}`;
  const projectImage = readProjectAsset(photo)?.href;
  const seoDescription = descStr || projectText(project.desc, locale);
  const video = readProjectVideo(project.video ?? '');
  const metrics = project.metrics ?? [];

  return (
    <>
      <SEO
        title={`${cleanTitle} – Mehdi Mamdouh`}
        locale={locale}
        description={seoDescription}
        image={photo}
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
        <Link className="text-link" href={categoryUrl(readCategory(query.categorie))}>
          {t.portfolio.back}
        </Link>
        <div className="story-cover">
          <header>
            <h1>{cleanTitle}</h1>
            <p className="lede">{descStr}</p>
            <div className="actions">
              {project.demo && project.demo !== '#' && (
                <a
                  className="button button-orange"
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.portfolio.demo}
                </a>
              )}
              {project.repo && (
                <a
                  className="button button-line"
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.portfolio.sourceCode}
                </a>
              )}
            </div>
          </header>
          {photo ? (
            <ProjectViewer key={project.id} src={photo} title={cleanTitle} />
          ) : (
            <div className="work-cover is-drawn">
              <ProjectSticker id={project.id} />
            </div>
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
          <div className="story-steps">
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
          <aside className="panel">
            <h2>{t.portfolio.hardware}</h2>
            <ul>
              {[...new Set([...project.hardware, ...project.tags])].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>
        </div>
      </article>
    </>
  );
}
