import { useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useUser } from '@auth0/nextjs-auth0/client';
import { ProjectSticker } from '@/components/drawings/ProjectDrawing';
import { Cable, Logo } from '@/components/drawings/SiteDrawings';
import { useLanguage } from '@/context/LanguageContext';
import { projectTitle, type ProjectSummary } from '@/lib/projects/presentation';
import { GITHUB_URL, LINKEDIN_URL } from '@/lib/site';

export default function Footer({ nextProject }: { nextProject?: ProjectSummary | null }) {
  const { t, locale } = useLanguage();
  const { user } = useUser();
  const { pathname } = useRouter();
  const [easterEggCount, setEasterEggCount] = useState(0);
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const home = pathname === '/';

  const handleEasterEgg = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    const newCount = easterEggCount + 1;
    setEasterEggCount(newCount);

    if (newCount >= 6) {
      setShowEasterEgg(true);
      setEasterEggCount(0);
      setTimeout(() => setShowEasterEgg(false), 5000);
    } else {
      timeoutRef.current = setTimeout(() => setEasterEggCount(0), 2000);
    }
  };

  const contact = (
    <Link className="button button-navy" href="/contact">
      {t.home.contactBtn}
    </Link>
  );
  let call: ReactNode = null;
  if (home) {
    call = (
      <>
        <p>{t.footer.homeCall}</p>
        <div className="actions">
          {contact}
          <a className="button button-line" href={`/cv/mehdi-mamdouh-${locale}.pdf`} download>
            {t.home.cvBtn}
          </a>
        </div>
      </>
    );
  } else if (pathname === '/portfolio' || pathname === '/cv') {
    call = (
      <>
        <p>{pathname === '/cv' ? t.footer.cvCall : t.footer.projectsCall}</p>
        {contact}
      </>
    );
  } else if (nextProject) {
    call = (
      <Link className="footer-next drawing-link" href={`/projects/${nextProject.id}`}>
        <span>
          {t.footer.nextProject} <strong>{projectTitle(nextProject, locale)}</strong>
        </span>
        <ProjectSticker id={nextProject.id} />
      </Link>
    );
  }

  return (
    <>
      {showEasterEgg && (
        <div className="easter-egg" role="status" onClick={() => setShowEasterEgg(false)}>
          <div className="panel">
            <h2>{t.footer.easterEggTitle}</h2>
            <p>{t.footer.easterEggText}</p>
            <p>{t.footer.easterEggClose}</p>
          </div>
        </div>
      )}

      {!home && <Cable />}
      <footer className="site-footer">
        <div className="page-width">
          {call && <div className={home ? 'footer-call is-home' : 'footer-call'}>{call}</div>}
          <div className="footer-links">
            <a
              className="footer-login"
              href={user ? '/api/auth/logout' : '/api/auth/login'}
              aria-label={user ? t.nav.logout : t.nav.login}
              title={user ? t.nav.logout : t.nav.login}
            >
              <Logo size={24} />
            </a>
            <p onClick={handleEasterEgg}>© {new Date().getFullYear()} Mehdi Mamdouh</p>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <Link href="/mentions-legales">{t.footer.legal}</Link>
            <Link href="/politique-confidentialite">{t.footer.privacy}</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
