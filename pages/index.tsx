import Link from 'next/link';
import SEO from '@/components/layout/SEO';
import { WiredDrawing } from '@/components/drawings/ProjectDrawing';
import { projectSummary, projectTitle, type ProjectSummary } from '@/lib/projects/presentation';
import { fetchPublishedProjects } from '@/lib/server/projectRepository';
import { useLanguage } from '../context/LanguageContext';

export async function getStaticProps() {
  const projects = await fetchPublishedProjects().catch((error) => {
    console.error('[home] Could not load published projects', error.message);
    return [];
  });
  return {
    props: { projects: projects.map(projectSummary) },
    revalidate: projects.length ? 60 : 10,
  };
}

// Les fils continuent jusqu’au bout de la dernière ligne, sur trois ou deux colonnes.
function fillers(count: number) {
  const wide = (3 - (count % 3)) % 3;
  const narrow = count % 2;
  return Array.from({ length: Math.max(wide, narrow) }, (_, i) => {
    if (i >= narrow) return 'only-wide';
    return i >= wide ? 'only-narrow' : undefined;
  });
}

export default function Home({ projects }: { projects: ProjectSummary[] }) {
  const { t, locale } = useLanguage();
  return (
    <>
      <SEO {...t.seo.home} locale={locale} type="profile" />
      <section className="page-width home-intro">
        <h1>{t.home.greeting}</h1>
        <p className="lede">{t.home.intro}</p>
      </section>
      {projects.length > 0 && (
        <section aria-labelledby="home-projects">
          <h2 id="home-projects" className="sr-only">
            {t.portfolio.title}
          </h2>
          <ul className="wired-grid">
            {projects.map((project) => (
              <li key={project.id}>
                <Link className="drawing-link" href={`/projects/${project.id}`}>
                  <WiredDrawing id={project.id} />
                  <h3>{projectTitle(project, locale)}</h3>
                </Link>
              </li>
            ))}
            {fillers(projects.length).map((className, i) => (
              <li key={i} className={className} aria-hidden="true">
                <WiredDrawing />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
