import Image from 'next/image';
import Link from 'next/link';
import { Download, Printer } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SEO from '../components/SEO';

export default function CV() {
  const { t, locale } = useLanguage();

  return (
    <>
      <SEO {...t.seo.cv} locale={locale} type="profile" />

      <article className="page-width resume">
        <header className="resume-header">
          <div className="page-heading">
            <p className="discipline">{t.nav.cv}</p>
            <h1>Mehdi Mamdouh</h1>
            <p>
              {t.cv.role} · {t.cv.objective}
            </p>
          </div>
          <Image src="/images/profile.jpeg" alt="Mehdi Mamdouh" width={114} height={138} priority />
        </header>
        <div className="resume-intro">
          <p>{t.cv.bio}</p>
          <div className="resume-actions">
            <a className="text-link" href={`/cv/mehdi-mamdouh-${locale}.pdf`} download>
              <Download size={16} aria-hidden="true" />
              {t.cv.download}
            </a>
            <button type="button" className="text-link" onClick={() => window.print()}>
              <Printer size={16} aria-hidden="true" />
              {t.cv.print}
            </button>
          </div>
        </div>
        <div className="resume-columns">
          <div>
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
                <a className="text-link" href="mailto:mehdimamdouh20@gmail.com">
                  mehdimamdouh20@gmail.com
                </a>
                <span>06000 Nice · {t.cv.licenseType}</span>
                <span>
                  <a className="text-link" href="https://mmsa.app">
                    mmsa.app
                  </a>
                  {' · '}
                  <a
                    className="text-link"
                    href="https://github.com/Mastr00"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                  </a>{' '}
                  ·{' '}
                  <a
                    className="text-link"
                    href="https://www.linkedin.com/in/mehdi-mamdouh/"
                    target="_blank"
                    rel="noreferrer"
                  >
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
            <section>
              <h2>{t.cv.interests}</h2>
              <p>{t.cv.interestsList}</p>
            </section>
          </aside>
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
            <Link className="text-link resume-project-link" href="/portfolio">
              {t.home.heroBtn}
            </Link>
          </section>
        </div>
      </article>
    </>
  );
}
