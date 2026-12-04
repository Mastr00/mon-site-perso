import Link from 'next/link';
import { useLanguage } from '../context/LanguageContext';
import { useState, useRef } from 'react';

export default function Footer() {
  const { t } = useLanguage();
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
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setShowEasterEgg(false)}
        >
          <div className="bg-cyber-800 border-2 border-cyber-accent p-8 rounded-xl text-cyber-50 text-center max-w-md animate-bounce shadow-[0_0_20px_rgba(56,189,248,0.3)]">
            <p className="text-6xl mb-4">🎉</p>
            <h2 className="text-2xl font-bold mb-2">{t.footer.easterEggTitle}</h2>
            <p className="text-cyber-400">{t.footer.easterEggText}</p>
            <p className="text-xs mt-4 opacity-60">{t.footer.easterEggClose}</p>
          </div>
        </div>
      )}

      <footer className="site-footer">
        <div className="page-width footer-inner">
          <p onClick={handleEasterEgg}>© {new Date().getFullYear()} Mehdi Mamdouh</p>
          <div className="footer-social">
            <a href="https://github.com/Mastr00" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/mehdi-mamdouh-8493162b3/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a href="mailto:mehdimamdouh20@gmail.com">Email</a>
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
