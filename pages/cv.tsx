import Image from 'next/image';
import { Printer } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import SEO from '../components/SEO';

export default function CV() {
  const { t } = useLanguage();

  return (
    <>
      <SEO
        title="CV Mehdi Mamdouh - Étudiant électronique & IoT à Nice"
        description="CV de Mehdi Mamdouh, étudiant en électronique à l'Université Côte d'Azur à Nice, expérience FabLab, IoT, systèmes embarqués, C/C++, Python et fabrication numérique."
        keywords={[
          'CV Mehdi Mamdouh',
          'Mehdi Mamdouh CV',
          'étudiant électronique Université Côte d Azur',
          'etudiant electronique Universite Cote d Azur',
          'FabLab UniCA',
          'fabrication numérique Nice',
          'fabrication numerique Nice',
          'compétences électronique IoT',
          'competences electronique IoT',
          'C++ Python VHDL',
        ]}
        type="profile"
      />

      <article className="page-width resume">
        <header className="resume-header">
          <div className="page-heading">
            <p className="discipline">{t.nav.cv}</p>
            <h1>Mehdi Mamdouh</h1>
            <p>{t.cv.subtitle}</p>
          </div>
          <Image src="/images/profile.jpeg" alt="Mehdi Mamdouh" width={114} height={138} priority />
        </header>
        <div className="resume-intro">
          <p>{t.cv.bio}</p>
          <button type="button" className="text-link" onClick={() => window.print()}>
            <Printer size={16} />
            {t.cv.download}
          </button>
        </div>
        <div className="resume-columns">
          <div>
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
            {[
              { title: t.cv.technicalProjects, projects: t.cv.technicalProjectsList },
              { title: t.cv.academicProjects, projects: t.cv.academicProjectsList },
            ].map((group) => (
              <section key={group.title}>
                <h2>{group.title}</h2>
                {group.projects.map((project) => (
                  <div key={project.title}>
                    <h3>{project.title}</h3>
                    <p>{project.desc}</p>
                    <p className="date-line">{project.tags.join(' · ')}</p>
                  </div>
                ))}
              </section>
            ))}
          </div>
          <aside>
            <section>
              <h2>{t.nav.contact}</h2>
              <address>
                <a className="text-link" href="mailto:mehdimamdouh20@gmail.com">
                  mehdimamdouh20@gmail.com
                </a>
                <span>06000 Nice</span>
                <span>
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
                    href="https://www.linkedin.com/in/mehdi-mamdouh-8493162b3/"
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
              <h2>{t.cv.machines}</h2>
              <ul>
                {t.cv.machinesList.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </section>
            <section>
              <h2>{t.cv.languages}</h2>
              <dl>
                {t.cv.languagesList.map((l) => (
                  <div key={l.name}>
                    <dt>{l.name}</dt>
                    <dd>{l.level}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <section>
              <h2>{t.cv.qualities}</h2>
              <p>{t.cv.qualitiesList.join(' · ')}</p>
            </section>
            <section>
              <h2>{t.cv.interests}</h2>
              <p>{t.cv.interestsList}</p>
            </section>
            <section>
              <h2>{t.cv.license}</h2>
              <p>{t.cv.licenseType}</p>
            </section>
          </aside>
        </div>
      </article>
    </>
  );
}
