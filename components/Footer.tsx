import Image from 'next/image';
import Link from 'next/link';
import { useUser } from '@auth0/nextjs-auth0/client';
import { useLanguage } from '../context/LanguageContext';
import { useState, useRef } from 'react';

export default function Footer() {
  const { t } = useLanguage();
  const { user } = useUser();
  const [easterEggCount, setEasterEggCount] = useState(0);
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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

  return (
    <>
      {/* Easter Egg Modal */}
      {showEasterEgg && (
        <div className="easter-egg" onClick={() => setShowEasterEgg(false)}>
          <div>
            <h2>{t.footer.easterEggTitle}</h2>
            <p>{t.footer.easterEggText}</p>
            <p>{t.footer.easterEggClose}</p>
          </div>
        </div>
      )}

      <footer className="site-footer">
        <div className="page-width footer-inner">
          <div className="footer-brand">
            <a
              className="footer-login"
              href={user ? '/api/auth/logout' : '/api/auth/login'}
              aria-label={user ? t.nav.logout : t.nav.login}
              title={user ? t.nav.logout : t.nav.login}
            >
              <Image src="/logo.png" width={20} height={20} alt="" />
            </a>
            <p onClick={handleEasterEgg}>© {new Date().getFullYear()} Mehdi Mamdouh</p>
          </div>
          <div className="footer-social">
            <a href="https://github.com/Mastr00" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/mehdi-mamdouh/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href="mailto:mehdimamdouh20@gmail.com">{t.footer.email}</a>
          </div>
          <div>
            <Link href="/mentions-legales">{t.footer.legal}</Link>
            <Link href="/politique-confidentialite">{t.footer.privacy}</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
