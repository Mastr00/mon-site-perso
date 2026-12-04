import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import ProjectCard, { type ProjectSummary } from '../components/ProjectCard';
import { useLanguage } from '../context/LanguageContext';
import { fetchPublishedProjects } from '../lib/supabase';

type HomeProps = { trail: boolean; selection: ProjectSummary[] };

export async function getStaticProps() {
  const projects = await fetchPublishedProjects().catch((error) => {
    console.error('[home] Could not load published projects', error.message);
    return [];
  });
  const trail = projects.some((project) => project.id === 'trail-gps');
  const selection = projects
    .filter((project) => project.id !== 'trail-gps')
    .slice(0, 3)
    .map(({ id, title, desc, descShort, image, tags, repo }) => ({
      id,
      title,
      desc,
      descShort,
      image,
      tags,
      repo,
    }));
  return { props: { trail, selection }, revalidate: projects.length ? 60 : 10 };
}

export default function Home({ trail, selection }: HomeProps) {
  const { t } = useLanguage();
  return (
    <>
      <SEO
        title="Mehdi Mamdouh - Étudiant électronique, IoT & cybersécurité à Nice"
        description="Portfolio de Mehdi Mamdouh, étudiant en électronique à Nice, passionné par l'IoT, les systèmes embarqués, la cybersécurité, ESP32, C/C++, Python et le web moderne."
        keywords={[
          'Mehdi Mamdouh électronique',
          'Mehdi Mamdouh electronique',
          'Mehdi Mamdouh cybersécurité',
          'Mehdi Mamdouh cybersecurite',
          'Mehdi Mamdouh IoT',
          'étudiant électronique Nice',
          'etudiant electronique Nice',
          'développeur systèmes embarqués Nice',
          'developpeur systemes embarques Nice',
          'portfolio Mehdi Mamdouh',
          'ESP32 Nice',
          'FabLab Université Côte d Azur',
          'FabLab Universite Cote d Azur',
        ]}
        type="profile"
      />
      <div className="page-width">
        <section className="intro" aria-labelledby="intro-name">
          <div className="intro-copy">
            <p className="discipline">{t.home.discipline}</p>
            <h1 id="intro-name" className="nameplate">
              Mehdi <span>Mamdouh</span>
            </h1>
            <p className="intro-text">{t.home.intro}</p>
            <div className="intro-actions">
              <Link className="ink-button" href="/portfolio">
                {t.home.heroBtn}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link className="text-link" href="/contact">
                {t.home.contactBtn}
              </Link>
            </div>
          </div>
          <figure className="bench-figure">
            <div className="bench-photo">
              <Image
                src={trail ? '/images/projects/trail-gps.png' : '/images/profile.jpeg'}
                alt={trail ? t.home.trailAlt : 'Mehdi Mamdouh'}
                fill
                priority
                sizes="(min-width: 760px) 50vw, 94vw"
              />
              {trail && (
                <span className="photo-note">
                  <span>{t.home.screenNote}</span>
                </span>
              )}
            </div>
            <figcaption>
              {trail ? (
                <Link href="/projects/trail-gps">
                  <span>
                    <strong>TrailNav GPS</strong>
                    <span className="bench-caption">{t.home.trailCaption}</span>
                  </span>
                  <ArrowRight size={20} aria-hidden="true" />
                </Link>
              ) : (
                'Mehdi Mamdouh · Nice'
              )}
            </figcaption>
          </figure>
        </section>
        {selection.length > 0 && (
          <section className="home-projects" aria-labelledby="selected-work">
            <div className="section-heading">
              <h2 id="selected-work">{t.home.selection}</h2>
              <Link className="text-link" href="/portfolio">
                {t.home.allProjects}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div className="work-grid work-grid-small">
              {selection.map((project) => (
                <ProjectCard key={project.id} project={project} compact />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
