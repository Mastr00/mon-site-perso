import { SITE_URL, SITE_EMAIL, MAIL_LINK, GITHUB_URL, LINKEDIN_URL } from '@/lib/site';
import Image from 'next/image';
import Link from 'next/link';
import { HobbyDrawing, type Hobby } from '@/components/drawings/SiteDrawings';
import { LaptopSitter } from '@/components/pixel/scenes';
import { useLanguage } from '../context/LanguageContext';
import SEO from '@/components/layout/SEO';

export default function CV() {
  const { t, locale } = useLanguage();

  return (
    <>
      <SEO {...t.seo.cv} locale={locale} type="profile" />

      <article className="page-width resume">
        <header className="resume-header">
          <Image
            className="photo-frame"
            src="/images/profile.jpeg"
            alt="Mehdi Mamdouh"
            width={220}
            height={260}
            priority
          />
          <div>
            <h1>Mehdi Mamdouh</h1>
            <p className="lede">
              {t.cv.role}, {t.cv.objective}
            </p>
            <div className="actions">
              <a className="button button-orange" href={`/cv/mehdi-mamdouh-${locale}.pdf`} download>
                {t.cv.download}
              </a>
              <button type="button" className="button button-line" onClick={() => window.print()}>
                {t.cv.print}
              </button>
            </div>
          </div>
        </header>
        <div className="panel resume-sheet has-sitter">
          <LaptopSitter />
          <div>
            <p className="resume-bio">{t.cv.bio}</p>
            <section>
              <h2>{t.cv.education}</h2>
              {t.cv.educationList.map((edu) => (
                <div key={edu.degree}>
                  <p className="date-line">
                    {edu.year} · {edu.location}
                  </p>
                  <h3>{edu.degree}</h3>
                  <p>{edu.school}</p>
                </div>
              ))}
            </section>
            <section>
              <h2>{t.cv.experience}</h2>
              {t.cv.experiences.map((exp) => (
                <div key={exp.company}>
                  <p className="date-line">
                    {exp.period} · {exp.location}
                  </p>
                  <h3>{exp.role}</h3>
                  <p>{exp.company}</p>
                  <ul>
                    {exp.tasks.map((task) => (
                      <li key={task}>{task}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          </div>
          <aside>
            <section>
              <h2>{t.nav.contact}</h2>
              <address>
                <a className="text-link" href={MAIL_LINK}>
                  {SITE_EMAIL}
                </a>
                <span>06000 Nice · {t.cv.licenseType}</span>
                <span>
                  <a className="text-link" href={SITE_URL}>
                    mmsa.app
                  </a>
                  {' · '}
                  <a className="text-link" href={GITHUB_URL} target="_blank" rel="noreferrer">
                    GitHub
                  </a>{' '}
                  ·{' '}
                  <a className="text-link" href={LINKEDIN_URL} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                </span>
              </address>
            </section>
            <section>
              <h2>{t.cv.skills}</h2>
              <dl>
                {t.cv.skillCategories.map((s) => (
                  <div key={s.category}>
                    <dt>{s.category}</dt>
                    <dd>{s.items}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <section>
              <h2>{t.cv.languages}</h2>
              <dl className="resume-languages">
                {t.cv.languagesList.map((l) => (
                  <div key={l.name}>
                    <dt>{l.name}</dt>
                    <dd>{l.level}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </aside>
        </div>
        <section className="resume-projects" aria-labelledby="cv-projects">
          <h2 id="cv-projects">{t.cv.projectsHeading}</h2>
          <dl>
            {t.cv.projects.map((project) => (
              <div key={project.title}>
                <dt>{project.title}</dt>
                <dd>{project.description}</dd>
              </div>
            ))}
          </dl>
          <Link className="text-link" href="/portfolio">
            {t.home.heroBtn}
          </Link>
        </section>
        <section className="resume-hobbies" aria-labelledby="cv-hobbies">
          <h2 id="cv-hobbies">{t.cv.interests}</h2>
          <ul>
            {(Object.keys(t.cv.hobbies) as Hobby[]).map((name) => (
              <li key={name}>
                <HobbyDrawing name={name} />
                {t.cv.hobbies[name]}
              </li>
            ))}
          </ul>
        </section>
      </article>
    </>
  );
}
