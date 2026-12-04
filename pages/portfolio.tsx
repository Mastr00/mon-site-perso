import SEO from '../components/SEO';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  categoryUrl,
  matchesCategory,
  projectCategories,
  readCategory,
} from '../lib/projectCategories';
import { fetchPublishedProjects } from '../lib/supabase';
import ProjectCard from '../components/ProjectCard';
import type { Project } from '../types';
import { useLanguage } from '../context/LanguageContext';

export async function getStaticProps() {
  try {
    const projects = await fetchPublishedProjects();
    return {
      props: { projects },
      revalidate: 60,
    };
  } catch (e) {
    const msg = e instanceof Error ? e.message : JSON.stringify(e);
    const hasUrl = !!process.env.NEXT_PUBLIC_SUPABASE_URL;
    const hasKey = !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    console.error(
      `[portfolio] getStaticProps FAILED | hasUrl=${hasUrl} hasKey=${hasKey} | err=${msg}`
    );
    return {
      props: { projects: [] },
      revalidate: 10,
    };
  }
}

export default function Portfolio({ projects }: { projects: Project[] }) {
  const { t } = useLanguage();
  const { query } = useRouter();
  const category = readCategory(query.categorie);
  const labels = {
    all: t.portfolio.filterAll,
    web: 'Web',
    iot: 'IoT',
    embedded: t.portfolio.embedded,
  };
  const filteredProjects = projects.filter((p) => matchesCategory(p.tags, category));

  return (
    <>
      <SEO
        title="Projets électronique, IoT, ESP32 & web - Mehdi Mamdouh"
        description="Projets de Mehdi Mamdouh à Nice : électronique, IoT, ESP32, systèmes embarqués, robotique, cybersécurité, Python, C/C++, React et Next.js."
        keywords={[
          'projets Mehdi Mamdouh',
          'portfolio électronique Nice',
          'portfolio electronique Nice',
          'projets IoT ESP32',
          'systèmes embarqués ESP32',
          'systemes embarques ESP32',
          'robotique OpenCV',
          'projets C++ Python',
          'developpeur React Next.js Nice',
        ]}
      />

      <section className="page-width archive">
        <header className="page-heading">
          <h1>{t.portfolio.title}</h1>
          <p>{t.portfolio.subtitle}</p>
        </header>
        <div className="archive-tools">
          <nav className="filter-bar" aria-label={t.portfolio.filterLabel}>
            {projectCategories.map((item) => (
              <Link
                key={item}
                href={categoryUrl(item)}
                shallow
                scroll={false}
                aria-current={item === category ? 'page' : undefined}
              >
                {labels[item]}
              </Link>
            ))}
          </nav>
          <p className="results-count" role="status">
            {filteredProjects.length}{' '}
            {filteredProjects.length === 1 ? t.portfolio.result : t.portfolio.results}
          </p>
        </div>
        <div className="work-grid">
          {filteredProjects.map((p) => (
            <ProjectCard key={p.id} project={p} category={category} />
          ))}
        </div>
        {!filteredProjects.length && (
          <p className="empty-note" role="status">
            {t.portfolio.empty}
          </p>
        )}
      </section>
    </>
  );
}
